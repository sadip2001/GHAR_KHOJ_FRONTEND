import { registerDecorator, ValidationArguments } from "class-validator";

// Custom rule: a field must equal another field in the same form
export function Match(other: string, message: string) {
  return (target: object, propertyName: string) => {
    registerDecorator({
      target: target.constructor,
      propertyName,
      options: { message },
      validator: {
        validate: (value: unknown, args: ValidationArguments) =>
          value === (args.object as Record<string, unknown>)[other],
      },
    });
  };
}
