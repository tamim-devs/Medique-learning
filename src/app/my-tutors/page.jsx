import DeleteTutorButton from "@/components/DeleteTutorButton";
import EditTutorButton from "@/components/EditTutorButton";
import { getTutor } from "@/lib/tutor/api";
import React from "react";

const MyTutorsPage = async () => {
  const tutors = await getTutor();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            My Tutors
          </h1>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage the tutors you have created.
          </p>
        </div>

        {/* Empty State */}
        {tutors.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              No tutors found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              You haven't added any tutors yet.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
                <thead className="border-b bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold">
                      Tutor
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold">
                      Subject
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold">
                      Experience
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold">
                      Hourly Rate
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y dark:divide-slate-800">
                  {tutors.map((tutor) => (
                    <tr key={tutor._id}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={tutor.image}
                            alt={tutor.name}
                            className="h-11 w-11 rounded-full object-cover"
                          />

                          <div>
                            <p className="font-semibold text-slate-900 dark:text-white">
                              {tutor.name}
                            </p>

                            <p className="text-sm text-slate-500">
                              {tutor.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm">
                        {tutor.subject}
                      </td>

                      <td className="px-6 py-4 text-sm">
                        {tutor.experience || "N/A"}
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold">
                        ${tutor.hourlyRate}/hr
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <EditTutorButton tutor={tutor} />

                          <DeleteTutorButton tutorId={tutor._id} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default MyTutorsPage;