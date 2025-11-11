import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { UpdateFeedbackDto } from './dto/update-feedback.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Feedback } from './schema/feedback.schema';
import { Model, Types } from 'mongoose';
import { AuthService } from 'src/auth/auth.service';
import { UserService } from 'src/user/user.service';

@Injectable()
export class FeedbackService {
  constructor(
    @InjectModel(Feedback.name) private feedbackService: Model<Feedback>,
    private authService: AuthService,
    // private userService: UserService,
  ) {}

  async create(
    userId: Types.ObjectId | string,
    createFeedbackDto: CreateFeedbackDto,
  ) {
    if (!userId) {
      throw new UnauthorizedException();
    }
    try {
      const newFeedback = await this.feedbackService.create({
        ...createFeedbackDto,
        feedbackOwnerId: userId,
        comments: [],
      });

      const existingUser = await this.authService.findOneById(userId);
      if (!existingUser) throw new UnauthorizedException('User not found');
      existingUser.feedbacks.push(newFeedback._id);
      await existingUser.save();
      return newFeedback;
    } catch (e) {
      console.log(e);
      throw e;
    }
  }

  async findAll() {
    const allFeedback = await this.feedbackService.find();
    return allFeedback;
  }

  // findOne(id: number) {
  //   return `This action returns a #${id} feedback`;
  // }

  // update(id: number, updateFeedbackDto: UpdateFeedbackDto) {
  //   return `This action updates a #${id} feedback`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} feedback`;
  // }
}
