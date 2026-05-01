const BASE_URL = process.env.BASE_URL || "http://localhost:3000/api/tasks";

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  let data;
  try {
    data = await response.json();
  } catch (_error) {
    data = { message: "Non-JSON response" };
  }

  return {
    status: response.status,
    ok: response.ok,
    data
  };
}

function logStep(title, result) {
  console.log(`\n=== ${title} ===`);
  console.log("Status:", result.status);
  console.log("Response:", JSON.stringify(result.data, null, 2));
}

async function run() {
  console.log("Running API operations test...");
  console.log(`Base URL: ${BASE_URL}`);

  // 1) Create task
  const createResult = await request("/", {
    method: "POST",
    body: JSON.stringify({
      title: "Interview practical test task",
      description: "Task created by automated operations test",
      dueDate: "2026-05-10T00:00:00.000Z",
      category: "Interview"
    })
  });
  logStep("Create Task", createResult);

  if (!createResult.ok || !createResult.data?.data?._id) {
    throw new Error("Create task failed. Stopping further operations.");
  }

  const taskId = createResult.data.data._id;

  // 2) Get all tasks
  const listResult = await request("/", { method: "GET" });
  logStep("Get All Tasks", listResult);

  // 3) Update task
  const updateResult = await request(`/${taskId}`, {
    method: "PATCH",
    body: JSON.stringify({
      title: "Updated interview test task",
      description: "Updated description from operations test",
      category: "UpdatedCategory"
    })
  });
  logStep("Update Task", updateResult);

  // 4) Mark complete
  const completeResult = await request(`/${taskId}/complete`, {
    method: "PATCH"
  });
  logStep("Mark Task Complete", completeResult);

  // 4b) Try marking complete again (validation check)
  const completeAgainResult = await request(`/${taskId}/complete`, {
    method: "PATCH"
  });
  logStep("Mark Complete Again (Expected Validation Error)", completeAgainResult);

  // 5) Delete task
  const deleteResult = await request(`/${taskId}`, {
    method: "DELETE"
  });
  logStep("Delete Task", deleteResult);

  // 6) Final list
  const finalListResult = await request("/", { method: "GET" });
  logStep("Final Task List", finalListResult);

  console.log("\nAll operations executed.");
}

run().catch((error) => {
  console.error("\nTest script failed:", error.message);
  process.exit(1);
});
