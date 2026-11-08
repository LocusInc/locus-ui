import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Locus Mail | Documentation",
  description:
    "Install Locus Mail, preview React email templates, and send through a typed API with Resend or a custom transport.",
};

export default function MailDocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
