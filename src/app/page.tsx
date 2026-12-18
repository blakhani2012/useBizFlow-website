import JsonLd, { pageStructuredData } from "@/components/JsonLd";
import HomePage from "@/components/HomePage";

export default function Page() {
  return (
    <>
      <JsonLd id="page-structured-data" data={pageStructuredData["/"]} />
      <HomePage />
    </>
  );
}
