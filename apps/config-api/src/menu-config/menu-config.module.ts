import { Module } from "@nestjs/common";
import { MenuConfigController } from "./menu-config.controller";
import { MenuConfigService } from "./menu-config.service";

@Module({
  controllers: [MenuConfigController],
  providers: [MenuConfigService]
})
export class MenuConfigModule {}
