# Purchase catalog maintenance

Approved website behavior is recorded in `00_Canon_Control/BOOK_PURCHASE_FLOW_CANON_2026-10-18.md`; current public-state navigation is `docs/CURRENT_PUBLIC_STATE_2026-10-28.md`. The [October 28 additions](../00_Canon_Control/BOOK1_ZH_HARDCOVER_VI_PAPERBACK_PURCHASE_2026-10-28.md) supplement the [October 25 catalog update](../00_Canon_Control/BOOK1_PURCHASE_LINKS_UPDATE_2026-10-25.md).

The reusable buyer interface lives at `/buy/` and on the Book 1 and Book 2 pages at `#buy`.
`content/bookstore.ts` holds public product destinations; `BookPurchase` renders them.

## Add a language or book

1. Confirm the book/edition is released or has a publisher-confirmed live preorder, and its public product identity is approved.
2. Open each exact product page and confirm language, binding, identity, price (where displayed), and ordering availability. If direct inspection is unavailable, document publisher-confirmed identity and availability separately from unverified storefront details.
3. Add a `StoreBook` or `BookEdition` entry with only its available formats and exact HTTPS product URLs. Record `verifiedOn`.
4. Use an author price only for a controlled Ingram link. Keep shipping/tax language. Other retailer buttons let the retailer display its current price.
5. Run `npm run check:bookstore`, the repository validation suite, and browser-check the new selection before release.

Books without any available offers stay out of the book picker. A stale or unsupported format falls back within the selected language. New books automatically appear in the shared buyer picker once their offers are added; do not add guessed links or label a production candidate as purchasable.

## Share links and QR codes

Use `/buy/?book=book1&lang=vi&format=hardcover` for Vietnamese hardcover, or the corresponding language/format parameters. The same parameters work on Book 1's page. Selection updates preserve other URL parameters. This domain-owned destination can remain stable when retailers change. Keep existing printed retailer QR codes functional where possible; do not replace their destinations by editing an unrelated link.

## December 5 Book 2 Amazon print availability

KDP's December 5 publication confirmations identify the English hardcover (`B0HP1N7FMK`) and paperback (`B0HNM2K68L`) of *Wisdom Has No Rank*. `verifiedOn` records the binding and destination confirmed by KDP. Direct Amazon page inspection was unavailable during the update. Amazon displays the current price and delivery terms.

Share `/buy/?book=book2&lang=en&format=hardcover` or `/buy/?book=book2&lang=en&format=paperback`. The book page embeds the same catalog at `/books/wisdom-has-no-rank/#buy`.

## December 6 Book 2 Kindle preorder verification

Amazon KDP confirmed that the English Kindle edition of *Wisdom Has No Rank* is available for preorder and that the release date is December 9, 2026, superseding December 12. The exact destination is `https://www.amazon.com/dp/B0HCJ6B26P`. `verifiedOn: 2026-12-06` records verification against KDP notifications, not independent Amazon storefront inspection, which was unavailable. No price, checkout success, or delivery before release is asserted. The two print destinations and verification dates are unchanged.

Share `/buy/?book=book2&lang=en&format=ebook` or `/books/wisdom-has-no-rank/?book=book2&lang=en&format=ebook#buy` once the website is deployed. The catalog uses the existing `ebook` format and the Kindle retailer. The date-neutral Order action and dated preorder-delivery note avoid implying immediate fulfillment or automatically claiming a verified post-release state. Verify actual release and deployed links separately. No raw private correspondence is included.

## Current October 28 purchase scope

Book 1 now has ten purchasable languages and twelve Ingram offers. Additions verified October 28:

- Traditional Chinese (`zh`, 繁體中文): hardcover, ISBN 979-8-952578-09-8, $18.88 USD.
- Vietnamese (`vi`, Tiếng Việt): paperback, ISBN 979-8-952578-13-5, $12.88 USD; the existing hardcover remains available.

Both exact new destinations match the supplied workbook, displayed product ISBN/binding and price, with enabled Buy Now buttons. Shipping and applicable tax are additional. Other offers retain their actual verification dates. The Vietnamese forthcoming message is removed, both bindings have native labels, and its shared “Mua sách” button label works for either binding.

Share links use `/buy/?book=book1&lang=zh&format=hardcover` and `/buy/?book=book1&lang=vi&format=paperback`. Book 1's embedded chooser uses the same catalog. The Spanish Ingram heading now correctly shows “Una Vida en Lecciones”, verified October 28; the earlier subtitle issue is resolved. Spanish paperback still has no supplied purchase URL.

## Historical October 25 purchase scope

Book 1 has nine purchasable languages: English, Vietnamese, Spanish, Korean, Japanese, French, German, Brazilian Portuguese and Italian. All nine have an exact verified Ingram hardcover offer at $18.88 USD; English also has its $12.88 Ingram paperback and existing retailer/digital/audio offers. Ingram prices exclude shipping and applicable tax. The ten Ingram destinations were opened and checked against binding, title/language, displayed ISBN, price and a Buy Now control on October 25.

Traditional Chinese is unchanged and has no new offer. The supplied workbook still has no Vietnamese or Spanish paperback checkout URL, so no new paperback button is added. A price cell alone does not establish an available offer. Keep the Italian paperback ISBN hold separate from the verified Italian hardcover 27-2.

Spanish listing metadata follow-up: the correct Spanish title, language description, hardcover binding and ISBN 07-4 are displayed, but the retailer heading incorrectly appends French subtitle text. The website retains the approved Spanish subtitle. Correct the Ingram title/subtitle fields separately; the verified destination is the Spanish product.

Use `lang=es`, `ko`, `ja`, `fr`, `de`, `pt` or `it` with `format=hardcover` for the new language share links. Unknown formats continue to fall back within the chosen language.

## Historical October 18 purchase scope

- English: Ingram hardcover $18.88 USD and paperback $12.88 USD; exact Amazon print, Kindle, Apple ebook, Audible, Apple audiobook and Amazon audiobook destinations.
- Vietnamese: Ingram hardcover $18.88 USD. Paperback is forthcoming and has no active purchase button.
- Apple ebook uses product `6804961980`, sold by Darren Dang under Dang Legacy Press and linked from Apple's audiobook page. The separate Draft2Digital listing is preserved at the provider and is not duplicated in the buyer interface.
- Exclude the older unavailable Vietnamese Friends link. Raw Gmail messages, attachment identifiers and private receipts remain outside this public repository.
- Other language and book release states are not changed by this interface. Existing covers, manuscripts, previews, family letters, and primary navigation are preserved.

Public price observations are as of October 18, 2026. Checkout, local delivery eligibility, payment, and order completion are controlled by each seller.

## November 9 Amazon hardcover links — author-supplied

Darren supplied five exact Amazon ASIN product URLs on November 9, 2026. The URLs below have search tracking removed; the Amazon product pages could not be independently fetched in this session. `verifiedOn: 2026-11-09` records the **author-supplied URL identification date**, not a claim of independent Amazon availability, ISBN, or checkout verification. Browser/retailer verification remains required before production promotion.

- Spanish (`es`): `https://www.amazon.com/dp/B0HPZFTYTJ/`
- Italian (`it`): `https://www.amazon.com/dp/B0HNH9V99K/`
- Brazilian Portuguese (`pt`): `https://www.amazon.com/dp/B0HN9T166C/`
- German (`de`): `https://www.amazon.com/dp/B0HN9DTKP3/`
- French (`fr`): `https://www.amazon.com/dp/B0HMGFYGDT/`

Existing IngramSpark destinations are preserved. These are proposed same-format hardcover alternatives; no new formats, book releases, price assertions, or source/production changes. Tracking issue: #51.

## November 11 production visibility follow-up

Darren reported that the Spanish Book 1 hardcover Amazon purchase option was absent from the live `/buy/` experience even though website PR #52 (merged as `a21c9b7`) already included the exact author-supplied Amazon ASIN `B0HPZFTYTJ` in `content/bookstore.ts`. See [Issue #53](https://github.com/darrendang/darrendang-com/issues/53) for live-deployment and cache diagnostics, including the four other language alternatives from that same PR.

This documentation-only maintenance commit is intended to trigger the existing push-to-`main` Pages build/deploy workflow at the *current* source revision. It does not add or change any purchase destination, book status, price, manuscript or published asset. A successful commit is not evidence that the workflow completed or that the link appears in the live browser; those require independent deployment and live readback.

## December 9 Book 2 Kindle release

KDP confirmed that the English Kindle edition of *Wisdom Has No Rank* is released and available for purchase, and Darren confirmed availability and requested the site update. The exact ASIN destination remains `https://www.amazon.com/dp/B0HCJ6B26P`. The verification date is December 9, 2026, based on publisher confirmation; independent storefront readback was unavailable. Remove the preorder-specific Order override and fulfillment note and use the standard Buy action. Hardcover and paperback links are unchanged. No price, regional availability, checkout or other retailer release is asserted.
