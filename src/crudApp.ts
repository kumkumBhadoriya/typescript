interface User {
  id: number;
  name: string;
}

let users: User[] = [];

function addUser(user: User) {
  users.push(user);
}

function getUser(): User[] {
  return users;
}

function updateUser(id: number, name: string) {
  users = users.map((u) => (u.id === id ? { ...u, name } : u));
}

function deleteUser(id: number) {
  users = users.filter((u) => u.id !== id);
}

addUser({ id: 1, name: "kumkum" });
addUser({ id: 2, name: "shruti" });
addUser({ id: 3, name: "shruti" });


updateUser(2, "jatin");

deleteUser(3);
console.log(getUser());
