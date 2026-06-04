import { Transform } from "class-transformer";
import { IsBoolean, IsIn, IsOptional, IsString, Matches } from "class-validator";

const routePattern = /^\/[-a-zA-Z0-9/_]*$/;

export class UpdateMenuConfigDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  displayName?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  @Matches(routePattern, { message: "route must start with / and contain only URL-safe path segments" })
  route?: string;

  @IsOptional()
  @IsString()
  @Matches(routePattern, {
    message: "activeWhen must start with / and contain only URL-safe path segments"
  })
  activeWhen?: string;

  @IsOptional()
  @IsString()
  moduleUrl?: string;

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
  @Transform(({ value }) => value)
  @IsBoolean()
  enabled?: boolean;
}
