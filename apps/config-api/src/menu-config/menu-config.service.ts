import { BadRequestException, Injectable, NotFoundException, OnModuleInit } from "@nestjs/common";
import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import { dirname, join } from "path";
import { defaultMenuConfigs } from "./default-menu-configs";
import { CreateMenuConfigDto } from "./dto/create-menu-config.dto";
import { UpdateMenuConfigDto } from "./dto/update-menu-config.dto";
import type { MenuConfigRecord } from "./menu-config.types";

@Injectable()
export class MenuConfigService implements OnModuleInit {
  private readonly dataFilePath = join(__dirname, "..", "..", "data", "menu-configs.json");

  async onModuleInit() {
    await this.ensureDataFile();
  }

  async findAll() {
    return this.readAll();
  }

  async findOne(id: string) {
    const configs = await this.readAll();
    const config = configs.find((item) => item.id === id);

    if (!config) {
      throw new NotFoundException(`Menu config ${id} was not found`);
    }

    return config;
  }

  async create(input: CreateMenuConfigDto) {
    const configs = await this.readAll();
    this.assertUnique(configs, input.name, input.route);

    const now = new Date().toISOString();
    const record: MenuConfigRecord = {
      id: this.createId(input.name),
      name: input.name,
      displayName: input.displayName,
      description: input.description ?? "",
      route: input.route,
      activeWhen: input.activeWhen ?? input.route,
      moduleUrl: input.moduleUrl,
      domElementId: input.domElementId ?? this.createDomElementId(input.name),
      navGroup: input.navGroup ?? "Custom",
      source: input.source ?? "remote",
      enabled: input.enabled ?? true,
      createdAt: now,
      updatedAt: now
    };

    configs.push(record);
    await this.writeAll(configs);
    return record;
  }

  async update(id: string, input: UpdateMenuConfigDto) {
    const configs = await this.readAll();
    const index = configs.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`Menu config ${id} was not found`);
    }

    const current = configs[index];
    const next: MenuConfigRecord = {
      ...current,
      ...input,
      activeWhen: input.activeWhen ?? input.route ?? current.activeWhen,
      updatedAt: new Date().toISOString()
    };

    if (input.name && !input.domElementId && current.domElementId === this.createDomElementId(current.name)) {
      next.domElementId = this.createDomElementId(input.name);
    }

    this.assertUnique(configs, next.name, next.route, id);
    configs[index] = next;
    await this.writeAll(configs);
    return next;
  }

  async remove(id: string) {
    const configs = await this.readAll();
    const target = configs.find((item) => item.id === id);

    if (!target) {
      throw new NotFoundException(`Menu config ${id} was not found`);
    }

    await this.writeAll(configs.filter((item) => item.id !== id));
    return target;
  }

  private async ensureDataFile() {
    try {
      await fs.access(this.dataFilePath);
    } catch {
      await fs.mkdir(dirname(this.dataFilePath), { recursive: true });
      await this.writeAll(defaultMenuConfigs);
    }
  }

  private async readAll() {
    const raw = await fs.readFile(this.dataFilePath, "utf8");
    return JSON.parse(raw) as MenuConfigRecord[];
  }

  private async writeAll(configs: MenuConfigRecord[]) {
    await fs.writeFile(this.dataFilePath, `${JSON.stringify(configs, null, 2)}\n`, "utf8");
  }

  private assertUnique(configs: MenuConfigRecord[], name: string, route: string, currentId?: string) {
    const duplicatedName = configs.find((item) => item.name === name && item.id !== currentId);

    if (duplicatedName) {
      throw new BadRequestException(`Application name ${name} already exists`);
    }

    const duplicatedRoute = configs.find((item) => item.route === route && item.id !== currentId);

    if (duplicatedRoute) {
      throw new BadRequestException(`Route ${route} already exists`);
    }
  }

  private createId(name: string) {
    const base = name
      .replace(/^@/, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase();

    return base || randomUUID();
  }

  private createDomElementId(name: string) {
    const base = name
      .replace(/^@/, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase();

    return `${base || "menu"}-slot`;
  }
}
