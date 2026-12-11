import { describe, expect, it } from 'vitest'
import {
  extractPolicyBody,
  fetchSdkPolicyHtml,
  findUnsafePolicyDocument,
  policyRequiredByDefault,
  stripStandaloneLanguageBar,
} from '../sdk-policy'

const LANGUAGE_BAR =
  '<div class="agigx-standalone-lang-bar"><label for="agigx-standalone-lang-select">Language</label>' +
  '<select id="agigx-standalone-lang-select" onchange="(function(v){location.hash=v})(this.value)">' +
  '<option value="en" selected>English</option></select></div>'

function policyDocument(body: string): string {
  return (
    '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width">' +
    '<style>.p{color:#111}</style></head><body>' +
    body +
    '</body></html>'
  )
}

function respond(status: number, text = ''): typeof fetch {
  return (async () => new Response(text, { status })) as typeof fetch
}

const options = { apiUrl: 'https://consent.test', domain: 'example.in' }

describe('fetchSdkPolicyHtml', () => {
  it('returns the body and the first head style, without the standalone language switcher', async () => {
    const html = await fetchSdkPolicyHtml('privacy_policy', {
      ...options,
      required: true,
      fetchImpl: respond(200, policyDocument(`<div class="agigx-policy-page">${LANGUAGE_BAR}<h1>Privacy</h1></div>`)),
    })
    expect(html).toBe('<style>.p{color:#111}</style><div class="agigx-policy-page"><h1>Privacy</h1></div>')
  })

  it('fails a required build when the policy is missing', async () => {
    await expect(
      fetchSdkPolicyHtml('cookie_policy', { ...options, required: true, fetchImpl: respond(404) }),
    ).rejects.toThrow(/cookie_policy for example\.in could not be loaded.*HTTP 404.*ALLOW_MISSING_POLICY=1/)
  })

  it('fails a required build when consent is unreachable', async () => {
    const failing = (async () => {
      throw new Error('connect ECONNREFUSED')
    }) as typeof fetch
    await expect(fetchSdkPolicyHtml('privacy_policy', { ...options, required: true, fetchImpl: failing })).rejects.toThrow(
      /ECONNREFUSED/,
    )
  })

  it('fails a required build when the policy is empty', async () => {
    await expect(
      fetchSdkPolicyHtml('privacy_policy', { ...options, required: true, fetchImpl: respond(200, policyDocument('  ')) }),
    ).rejects.toThrow(/the policy is empty/)
  })

  it('returns null when the policy is optional and missing', async () => {
    await expect(fetchSdkPolicyHtml('privacy_policy', { ...options, required: false, fetchImpl: respond(404) })).resolves.toBeNull()
  })

  it('rejects unsafe markup even when the policy is optional', async () => {
    await expect(
      fetchSdkPolicyHtml('privacy_policy', {
        ...options,
        required: false,
        fetchImpl: respond(200, policyDocument('<p>Hi</p><img src="x" onerror="alert(1)">')),
      }),
    ).rejects.toThrow(/unsafe markup \(inline event handler/)
  })
})

describe('findUnsafePolicyDocument', () => {
  it('ignores <meta> in the head, which never reaches the page', () => {
    expect(findUnsafePolicyDocument(policyDocument('<p>ok</p>'))).toEqual([])
  })

  it.each([
    ['<script>alert(1)</script>', '<script> element'],
    ['<iframe src="https://x"></iframe>', 'embedded frame or object'],
    ['<a href="javascript:alert(1)">x</a>', 'javascript: or vbscript: URL'],
    ['<form action="https://x"></form>', '<form> element'],
    ['<link rel="stylesheet" href="https://x">', '<base>, <meta> or <link> element'],
    ['<a href="data:text/html,<b>x</b>">x</a>', 'data:text/html URL'],
  ])('flags %s', (body, reason) => {
    expect(findUnsafePolicyDocument(policyDocument(body))).toContain(reason)
  })

  // Each of these runs script in a browser, and each passed the check before.
  it.each([
    ['<img/onerror=alert(1) src=x>', 'inline event handler (on...=)'],
    ['<img src="x"onerror=alert(1)>', 'inline event handler (on...=)'],
    ["<img src='x'onerror=alert(1)>", 'inline event handler (on...=)'],
    ['<img title=">" onerror=alert(1) src=x>', 'inline event handler (on...=)'],
    ['<svg><a/onclick=alert(1)>x</a></svg>', 'inline event handler (on...=)'],
    ['<a href="java&#x09;script:alert(1)">x</a>', 'javascript: or vbscript: URL'],
    ['<a href="java&Tab;script:alert(1)">x</a>', 'javascript: or vbscript: URL'],
    ['<a href="java\nscript:alert(1)">x</a>', 'javascript: or vbscript: URL'],
    ['<a href="&#106;avascript:alert(1)">x</a>', 'javascript: or vbscript: URL'],
    ['<a href="&#0000106avascript:alert(1)">x</a>', 'javascript: or vbscript: URL'],
    ['<a href="javascript&colon;alert(1)">x</a>', 'javascript: or vbscript: URL'],
    ['<a href="data&#58;text/html,x">x</a>', 'data:text/html URL'],
  ])('flags the disguised %s', (body, reason) => {
    expect(findUnsafePolicyDocument(policyDocument(body))).toContain(reason)
  })

  it('accepts ordinary policy text, links and character references', () => {
    const body =
      '<h2>Online services</h2><p>We process data based on consent, once a year.</p>' +
      '<p><a href="https://example.in/onboarding?step=1&amp;on=2" title="Onboarding">Onboarding</a></p>' +
      '<p>Fees in &#8377; or &#x20B9;, contact: privacy@example.in</p>'
    expect(findUnsafePolicyDocument(policyDocument(body))).toEqual([])
  })

  it('flags the language switcher when it has not been removed', () => {
    expect(findUnsafePolicyDocument(policyDocument(LANGUAGE_BAR))).toContain('inline event handler (on...=)')
    expect(findUnsafePolicyDocument(stripStandaloneLanguageBar(policyDocument(LANGUAGE_BAR)))).toEqual([])
  })
})

describe('extractPolicyBody', () => {
  it('drops scripts from the body', () => {
    expect(extractPolicyBody('<body><p>a</p><script>x()</script></body>')).toBe('<p>a</p>')
  })
})

describe('policyRequiredByDefault', () => {
  it('requires the policy in production builds unless explicitly allowed', () => {
    expect(policyRequiredByDefault({ NODE_ENV: 'production' })).toBe(true)
    expect(policyRequiredByDefault({ NODE_ENV: 'production', ALLOW_MISSING_POLICY: '1' })).toBe(false)
    expect(policyRequiredByDefault({ NODE_ENV: 'development' })).toBe(false)
  })
})
