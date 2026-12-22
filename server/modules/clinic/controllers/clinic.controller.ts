import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseFilters,
} from "@nestjs/common";
import { ApiExceptionFilter } from "../../../common/api-exception.filter";
import { CreateClinicDto } from "../dto/req/create-clinic.dto";
import { UpdateClinicDto } from "../dto/req/update-clinic.dto";
import { ClinicService } from "../services/clinic.service";

@Controller("api/clinic")
@UseFilters(ApiExceptionFilter)
export class ClinicController {
  constructor(private readonly clinicService: ClinicService) {}

  @Post()
  create(@Body() createClinicDto: CreateClinicDto) {
    return this.clinicService.create(createClinicDto);
  }

  @Get()
  findAll() {
    return this.clinicService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.clinicService.findOne(+id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateClinicDto: UpdateClinicDto) {
    return this.clinicService.update(+id, updateClinicDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.clinicService.remove(+id);
  }
}
