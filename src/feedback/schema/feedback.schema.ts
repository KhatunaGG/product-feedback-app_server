
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { CategoryEnum, StatusEnum } from '../feedback.enums';

// export type FeedbackDocument = Feedback & Document;

@Schema({ timestamps: true })
export class Reply {
  @Prop({ required: true })
  content: string;

  @Prop()
  title?: string;
}

export const ReplySchema = SchemaFactory.createForClass(Reply);

@Schema({ timestamps: true })
export class Comment {
  @Prop({ required: true })
  content: string;

  @Prop()
  title?: string;

  @Prop({ type: [ReplySchema], default: [] })
  replies: Reply[];
}

export const CommentSchema = SchemaFactory.createForClass(Comment);

@Schema({ timestamps: true })
export class Feedback {
  @Prop({ required: true })
  content: string;

  @Prop()
  title?: string;

  @Prop({ enum: CategoryEnum, default: CategoryEnum.All })
  category?: CategoryEnum;

  @Prop({ enum: StatusEnum, default: StatusEnum.Suggestion })
  status?: StatusEnum;

  @Prop({ type: [CommentSchema], default: [] })
  comments: Comment[];

  @Prop({ type: Types.ObjectId, ref: 'User' })
  feedbackOwnerId: Types.ObjectId;

//   @Prop({ type: Types.ObjectId })
// feedbackOwnerId: Types.ObjectId;
}

export const FeedbackSchema = SchemaFactory.createForClass(Feedback);
