import bcrypt from "bcryptjs";

//genereate hash password
export function hashPassword(password) {
  return bcrypt.hashSync(password, 10);
}

//verify password
export function comparePassword(password, hashPassword) {
  return bcrypt.compareSync(password, hashPassword);
}
