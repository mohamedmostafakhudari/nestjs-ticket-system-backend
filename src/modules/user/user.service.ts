import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from 'src/modules/user/dto/create-user.dto';
import { UpdateUserDto } from 'src/modules/user/dto/update-user.dto';
import { User, UserDocument } from 'src/modules/user/schemas/user.schema';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async findAll() {
    return await this.userModel.find().exec();
  }

  async findOneById(id: string): Promise<UserDocument | null> {
    return await this.userModel.findOne({ _id: id }).exec();
  }

  async findOneByEmail(email: string): Promise<UserDocument | null> {
    return await this.userModel.findOne({ email }).select('+password').exec();
  }

  async create(userData: CreateUserDto) {
    try {
      return await this.userModel.create(userData);
    } catch (error) {
      throw new ConflictException('Something went wrong' + ' ' + error);
    }
  }

  async updateUser(id: string, updatedUser: UpdateUserDto) {
    const user = await this.userModel
      .findByIdAndUpdate(id, updatedUser, { new: true })
      .exec();

    if (!user) {
      throw new NotFoundException(`User #${id} not found`);
    }

    return user;
  }

  async deleteUser(id: string) {
    const user = await this.userModel.findByIdAndDelete(id).exec();

    if (!user) {
      throw new NotFoundException(`User #${id} not found`);
    }

    return { message: 'User deleted' };
  }
}
