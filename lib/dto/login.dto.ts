import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginDto {
  @IsEmail({}, { message: "Enter a valid email, like name@example.com" })
  email!: string;

  @IsNotEmpty({ message: "Enter your password" })
  password!: string;
}
