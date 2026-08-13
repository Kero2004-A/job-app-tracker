import Loading from "@/components/Loading";

export default function DashboardLoading() {
  return (
    <Loading
      title="Loading dashboard..."
      description="Fetching your board"
      fullScreen={false}
      className="min-h-[calc(100vh-5rem)]"
    />
  );
}
