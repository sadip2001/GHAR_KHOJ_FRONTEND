import { IsEmail, IsNotEmpty, Matches, MinLength } from "class-validator";
import { Match } from "./match.decorator";

export class RegisterDto {
  @MinLength(3, { message: "Name must be at least 3 characters" })
  name!: string;

  @IsEmail({}, { message: "Enter a valid email, like name@example.com" })
  email!: string;

  @Matches(/^(?=.*[A-Z])(?=.*\d).{8,}$/, {
    message: "Use 8+ characters with a capital letter and a number",
  })
  password!: string;

  @IsNotEmpty({ message: "Re-enter your password" })
  @Match("password", "Passwords do not match")
  confirmPassword!: string;
}
