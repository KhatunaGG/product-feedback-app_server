import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { SignInDto } from './dto/sign-in.dto';
import { JwtService } from '@nestjs/jwt';
import { Types } from 'mongoose';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private jwtService: JwtService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const { email, password } = createUserDto;
    try {
      const existingUser = await this.userService.findOne(email);
      if (existingUser) throw new BadRequestException('User already exist');
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
        ...createUserDto,
        password: hashedPassword,
        feedbacks: [],
        // comments: []
      };
      await this.userService.create(newUser);
    } catch (e) {
      console.log(e);
      throw e;
    }
  }

  async signIn(signInDto: SignInDto) {
    try {
      const { email, password } = signInDto;
      if (!email || !password) {
        throw new BadRequestException(
          'Invalid credentials: email and password are required',
        );
      }
      const existingUser = await this.userService.findOne(email);
      if (!existingUser) {
        throw new BadRequestException('Invalid credentials');
      }

      const isPasswordEqual = await bcrypt.compare(
        password,
        existingUser.password,
      );

      if (!isPasswordEqual)
        throw new BadRequestException('Invalid credentials');

      const payload = {
        sub: existingUser._id,
      };
      const expire = 60 * 60;
      const accessToken = await this.jwtService.signAsync(payload, {
        expiresIn: expire,
      });
      return {
        token: accessToken,
      };
    } catch (e) {
      console.log(e);
      throw e;
    }
  }

  async getCurrentUser(userId: Types.ObjectId | string) {
    try {
      if (!userId) {
        throw new UnauthorizedException();
      }
      const user = this.userService.findCurrentUser(userId);
      if (!user) {
        throw new UnauthorizedException('User not found');
      }
      return user;
    } catch (e) {
      console.log(e);
      throw e;
    }
  }

  async findOneById(userId: Types.ObjectId | string) {
    try {
      return await this.userService.findOneById(userId);
    } catch (e) {
      console.log(e);
      throw e;
    }
  }

  // findAll() {
  //   return `This action returns all auth`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} auth`;
  // }

  // update(id: number, updateAuthDto: UpdateAuthDto) {
  //   return `This action updates a #${id} auth`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} auth`;
  // }
}
