"use strict";
;
const userResponse = {
    status: "success",
    data: ["Mohit", "Alice", "Bob"]
};
// 2. Error case
const errorResponse = {
    status: "error",
    errorMessage: "404 Page Not Found"
};
function processResult(result) {
    if (result.status === "success" && result.data) {
        console.log("data Loaded", result.data);
    }
    else if (result.status === "error") {
        console.log("Fetch failed : ", result.errorMessage);
    }
}
processResult(userResponse);
