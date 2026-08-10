import { getServerSession } from "@/lib/auth/auth";
import { redirect } from "next/navigation";
import connectDB from "../../lib/db";
import { Board } from "../../lib/models";
import KanbanBoard from "@/components/kanban-board";

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session?.user) {
    redirect("/sign-in");
  }

  await connectDB();

  const board = await Board.findOne({
    userId: session.user.id,
    name: "Job Hunt",
  })
    .populate("columns")
    .lean();

  if (!board) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <p>Job board not found.</p>
      </div>
    );
  }

  const serializedBoard = {
    _id: board._id.toString(),
    name: board.name,
    userId: board.userId,

    columns: board.columns.map((column: any) => ({
      _id: column._id.toString(),
      name: column.name,
      boardId: column.boardId.toString(),
      order: column.order,

      jobApplications: (column.jobApplications ?? []).map(
        (job: any) => ({
          ...job,
          _id: job._id.toString(),
          columnId: job.columnId?.toString(),
        })
      ),
    })),
  };

  console.log(serializedBoard);

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Job Hunt</h1>

        <p className="text-muted-foreground">
          Track your job applications
        </p>
      </div>

      <KanbanBoard board={serializedBoard} userId={session.user.id} />
    </div>
  );
}