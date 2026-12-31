import { IsEmail } from "class-validator";

export class ForgetPasswordDto {
  @IsEmail({}, { message: "Enter a valid email, like name@example.com" })
  email!: string;
}
