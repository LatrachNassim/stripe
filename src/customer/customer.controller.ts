import { Body, Controller, Get, Injectable, Post } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create.customer.dto';
import Stripe from 'stripe';
import { ResponseData } from '../responses/response.http';

@Controller("customers")
export class CustomerController {
    constructor(private readonly customerService: CustomerService){}

    @Post() 
    async create(@Body() body: CreateCustomerDto): Promise<ResponseData<{customer: Stripe.Customer}>> {
        const customer = await this.customerService.createCustomer(body);
        return {
            data: {customer: customer},
            message: "Customer created"
        }
    } 

    @Get() 
    async getList(): Promise<ResponseData<{customers: Stripe.Response<Stripe.ApiList<Stripe.Customer>>}>> {
        const customers = await this.customerService.getListStripe();
        return {
            data: {customers},
            message: "Customer list"
        }
    } 

    @Get(":id") 
    async getById(@Body() body: CreateCustomerDto): Promise<ResponseData<{customer: Stripe.Customer}>> {
        const customer = await this.customerService.createCustomer(body);
        return {
            data: {customer},
            message: "Customer created"
        }
    } 
}
