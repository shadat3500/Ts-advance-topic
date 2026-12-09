export {};

interface IUser {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}

type CreateUserDto = Omit<IUser, '_id'>;
type UpdateUserDto = Partial<CreateUserDto>;
type PublicUser = Omit<IUser, 'password'>;
type LoginDto = Pick<IUser, 'email' | 'password'>;

type Role = IUser['role'];
const permissions: Record<Role, string[]> = { admin: ['read', 'write'], user: ['read'] };

type MyPartial<T> = { [K in keyof T]?: T[K] };
const update: MyPartial<IUser> = { name: 'Bob' };

console.log(permissions, update);
