import { NewUser } from "../../db/schema/users";
import * as userService from "./users.repository";

export const getAllUsers = () => {
	return userService.findAll;
};

export const getUserById = (id: number) => {
	return userService.findById(id);
};

export const createUser = async (payload: NewUser) => {
	const exists = await userService.findByEmail(payload.email);
	if (exists) {
		return { ok: false as const, error: "Oops! Email already exists" };
	}
	const user = await userService.create(payload);
	return { ok: true as const, data: user };
};
