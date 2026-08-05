"use strict";
var UserRole;
(function (UserRole) {
    UserRole["Admin"] = "Admin";
    UserRole["Editor"] = "Editor";
    UserRole["Viewer"] = "Viewer";
})(UserRole || (UserRole = {}));
;
function hasPermission(role, action) {
    if (role === "Admin") {
        return true;
    }
    else if (role === "Editor" && (action === "READ" || action === "WRITE")) {
        return true;
    }
    else if (role === "Viewer" && action === "READ") {
        return true;
    }
    else {
        return false;
    }
}
console.log(hasPermission(UserRole.Editor, "DELETE"));
