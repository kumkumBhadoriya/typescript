"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let users = [];
function addUser(user) {
    users.push(user);
}
function getUser() {
    return users;
}
function updateUser(id, name) {
    users = users.map((u) => (u.id === id ? { ...u, name } : u));
}
function deleteUser(id) {
    users = users.filter((u) => u.id !== id);
}
addUser({ id: 1, name: "kumkum" });
addUser({ id: 2, name: "shruti" });
addUser({ id: 3, name: "shruti" });
console.log(getUser());
updateUser(2, "jatin");
deleteUser(3);
//# sourceMappingURL=crudApp.js.map