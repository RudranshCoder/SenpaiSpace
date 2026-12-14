import EmptyState from "@/components/common/EmptyState";

export default function NotFoundPage() {
  return (
    <main className="container py-24">
      <EmptyState
        icon="search"
        title="Page not found"
        description="This page does not exist."
        actionLabel="Back to home"
        actionHref="/"
      />
    </main>
  );
}
