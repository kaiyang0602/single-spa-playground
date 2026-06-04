import { Transform } from "class-transformer";
import { IsBoolean, IsIn, IsNotEmpty, IsOptional, IsString, Matches } from "class-validator";

const routePattern = /^\/[-a-zA-Z0-9/_]*$/;

export class CreateMenuConfigDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  displayName!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  @Matches(routePattern, { message: "route must start with / and contain only URL-safe path segments" })
  route!: string;

  @IsOptional()
  @IsString()
  @Matches(routePattern, {
    message: "activeWhen must start with / and contain only URL-safe path segments"
  })
  activeWhen?: string;

  @IsString()
  @IsNotEmpty()
  moduleUrl!: string;

  @IsOptional()
  @IsString()
  domElementId?: string;

  @IsOptional()
  @IsString()
  navGroup?: string;

  @IsOptional()
  @IsIn(["local", "remote"])
  source?: "local" | "remote";

  @IsOptional()
  @Transform(({ value }) => value ?? true)
  @IsBoolean()
  enabled?: boolean;
}
