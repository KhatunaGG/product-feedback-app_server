import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ timestamps: true })
export class User {
  @Prop()
  name: string;

  @Prop()
  lastName: string;

  @Prop({ unique: true })
  email: string;

  @Prop()
  userName: string;

  @Prop({ selected: false })
  password: string;

  @Prop({ type: [Types.ObjectId], ref: 'Feedback', default: [] })
  feedbacks: Types.ObjectId[];
}

export const UserSchema = SchemaFactory.createForClass(User);
