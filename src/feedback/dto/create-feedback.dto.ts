import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class CreateReplyReply {
  @IsString()
  @IsNotEmpty()
  content: string;

  @IsString()
  @IsOptional()
  title?: string;
}

export class createCommentDto {
  @IsString()
  @IsNotEmpty()
  content: string;

  @IsString()
  @IsOptional()
  title?: string;

  //   replies: Reply[];
  @ValidateNested({ each: true })
  @Type(() => CreateReplyReply)
  @IsOptional()
  replies?: CreateReplyReply[];
}

export class CreateFeedbackDto {
  @IsString()
  @IsNotEmpty()
  content: string;

  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  status?: string;

  @ValidateNested({ each: true })
  @Type(() => createCommentDto)
  @IsOptional()
  comments?: createCommentDto[];
}
