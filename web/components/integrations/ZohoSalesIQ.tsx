import Script from "next/script";

const WIDGET_CODE =
  "siq60547c8c35e4e7c219f04f097e3d9a3ea34194c7433021ac38e2caec16e674824ebe05c26289641b7a230ca49b42e911";

/** Zoho SalesIQ live-chat widget (index, contact_us and enquiry load it). */
export default function ZohoSalesIQ() {
  return (
    <>
      <Script id="zsiqchat" strategy="afterInteractive">
        {`window.$zoho = window.$zoho || {};
window.$zoho.salesiq = window.$zoho.salesiq || { widgetcode: "${WIDGET_CODE}", values: {}, ready: function () {} };`}
      </Script>
      <Script id="zsiqscript" src="https://salesiq.zoho.in/widget" strategy="afterInteractive" />
    </>
  );
}
