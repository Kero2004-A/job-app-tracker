import Loading from "@/components/Loading";

export default function SignInLoading() {
  return (
    <Loading
      title="Loading sign in..."
      description="Preparing authentication"
      fullScreen={false}
      className="min-h-[calc(100vh-5rem)]"
    />
  );
}
