import { users } from "./data.js";
export let activeUsers=users.filter(u=>u.active);
export let activeUserNames=activeUsers.map(u=>u.name);
export let adminExists=users.some(u=>u.role==="admin");
export let findUserById=id=>users.find(u=>u.id===id);
export let deactivateUser=id=>users.map(u=>u.id===id?{...u,active:false}:u);
