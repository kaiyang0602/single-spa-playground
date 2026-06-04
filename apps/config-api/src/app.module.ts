import { Module } from "@nestjs/common";
import { MenuConfigModule } from "./menu-config/menu-config.module";

@Module({
  imports: [MenuConfigModule]
})
export class AppModule {}
