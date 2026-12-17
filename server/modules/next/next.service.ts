import { Injectable, OnModuleInit } from "@nestjs/common";
import next from "next";
import { Request, Response } from "express";

@Injectable()
export class NextService implements OnModuleInit {
  private nextApp!: ReturnType<typeof next>;

  async onModuleInit() {
    console.log("Module initialized: NextService😂");
    const dev = process.env.NODE_ENV !== "production";
    this.nextApp = next({ dev });
    await this.nextApp.prepare();
  }

  handle(req: Request, res: Response) {
    return this.nextApp.getRequestHandler()(req, res);
  }
}
