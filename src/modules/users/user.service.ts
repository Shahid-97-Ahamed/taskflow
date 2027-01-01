import { tr } from 'zod/v4/locales/index.js';
import { NewUser } from '../../db/schema/users';
import * as userRepository from "./users.repository";

export const getAllUsers = () => {
	return userRepository.findAll;
};

export const getUserById = (id: number) => {
	return userRepository.findById(id);
};

export const createUser = async (payload: NewUser) => {
	const exists = await userRepository.findByEmail(payload.email);
	if (exists) {
		return { ok: false as const, error: "Oops! Email already exists" };
	}
	const user = await userRepository.create(payload);
	return { ok: true as const, data: user };
};


export const userUpdate = async(id:number,paylode:Partial<NewUser>)=>{

    const existing  =await userRepository.findById(id)

    if(!existing ){
        return {
            ok:false as const,
            reason:"NOT_FOUND"  as const,
            message:"User Not Found"
        }
    }

    if(paylode.email !== undefined){
        const emailOwener =await userRepository.findByEmail(paylode.email)

        if(emailOwener && emailOwener.id !==id){
            return { 
            ok:false as const,
            reason:"EMAIL_TAKEN"  as const,
            message:"Email already in used"}
        }
       
    }

    const update =await userRepository.update(id,paylode)
    if(!update){
        return{
            ok:false as const,
            reasone:"NOT_FOUND" as const,
            message:"User not found",
        }
    }
    return {ok:true as const,data:update}
}

export const deleteUser =async(id:number)=>{
    const remove = await userRepository.remove(id)
    if(!remove?.id){
        return {
            ok:false,
            message:"Delete user not found"
        }
    }
    return {
        ok:true,
        message:"User deleted successfully",
        data:remove
    }
}