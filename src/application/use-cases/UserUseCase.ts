import { UserRepository } from "../../domain/repositories/UserRepository.js";

import { User } from "../../domain/entities/User.js";

import { CreateUserDTO , LoginUserDto} from "../dtos/UserDTO.js";

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { AppError } from "../../domain/errors/AppError.js";
export class UserUseCases{
    constructor(private readonly userRepository: UserRepository){}



    async createUser(data: CreateUserDTO): Promise<Omit<User, 'password'>> {
        const existe = await this.userRepository.findByUser(data.user);
        if(existe) throw new AppError('El usuario ya está registrado', 400);
        //haskear contra
        const hashedPassword =  await bcrypt.hash(data.password, 10);

        const nuevaUser = await this.userRepository.create({
            ...data,
            password: hashedPassword
        });
        if(!nuevaUser){
                throw new AppError("No se pudo crear correctamente el usuario", 400);        }

        const {password:_, ...usuarioSinPasswors} = nuevaUser;
        return usuarioSinPasswors
        

    }

    async login(data:LoginUserDto){
        const usuario = await this.userRepository.findByUser(data.user);
        if (!usuario) throw new AppError('Credenciales inválidas', 401);

        const passwordValido = await bcrypt.compare(data.password, usuario.password);
        if (!passwordValido) throw new AppError('Credenciales inválidas', 401);


        const token = jwt.sign(
            { id: usuario.id, user: usuario.user },
            process.env.JWT_SECRET || 'secret_fallback',
            { expiresIn: '24h' }
        );

        return token;




    }
}