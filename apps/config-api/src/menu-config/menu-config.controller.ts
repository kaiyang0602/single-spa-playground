import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { CreateMenuConfigDto } from "./dto/create-menu-config.dto";
import { UpdateMenuConfigDto } from "./dto/update-menu-config.dto";
import { MenuConfigService } from "./menu-config.service";

@Controller("menu-configs")
export class MenuConfigController {
  constructor(private readonly menuConfigService: MenuConfigService) {}

  @Get()
  findAll() {
    return this.menuConfigService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.menuConfigService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateMenuConfigDto) {
    return this.menuConfigService.create(body);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: UpdateMenuConfigDto) {
    return this.menuConfigService.update(id, body);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.menuConfigService.remove(id);
  }
}
