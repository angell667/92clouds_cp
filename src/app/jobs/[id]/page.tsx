import { JOBS_DB } from "../data";
import JobDetailsClient from "./JobDetailsClient";

export async function generateStaticParams() {
  return JOBS_DB.map((job) => ({
    id: job.id.toString(),
  }));
}

export default function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  return <JobDetailsClient params={params} />;
}