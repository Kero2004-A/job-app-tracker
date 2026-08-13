import Loading from "@/components/Loading";

export default function SignUpLoading() {
  return (
    <Loading
      title="Loading sign up..."
      description="Preparing account setup"
      fullScreen={false}
      className="min-h-[calc(100vh-5rem)]"
    />
  );
}
