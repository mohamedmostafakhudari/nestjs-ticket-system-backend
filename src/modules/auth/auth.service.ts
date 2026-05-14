import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from 'src/modules/auth/dto/login.dto';
import { RegisterDto } from 'src/modules/auth/dto/register.dto';
import { UserDocument } from 'src/modules/user/schemas/user.schema';
import { UserService } from 'src/modules/user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}
  async register(registeredUser: RegisterDto) {
    const saltOrRounds = 10;
    const hashedPassword = await bcrypt.hash(
      registeredUser.password,
      saltOrRounds,
    );
    const user = await this.userService.create({
      ...registeredUser,
      password: hashedPassword,
    });
    return { message: 'User Created!', User: { name: user.name } };
  }

  async login(loginDto: LoginDto): Promise<Required<{ accessToken: string }>> {
    const user = await this.userService.findOneByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid Email or Password');
    }

    const passwordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );
    if (!passwordValid) {
      throw new UnauthorizedException('Invalid Email or Password');
    }

    return this.generateToken(user);
  }

  private async generateToken(user: UserDocument) {
    const payload = {
      email: user.email,
      role: user.role,
      sub: user._id.toString(),
    };
    return {
      accessToken: await this.jwtService.signAsync(payload),
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
        id: user._id.toString(),
      },
    };
  }
}
