import { Inject, Injectable, Logger } from '@nestjs/common';
import Stripe from 'stripe';
import { CreateCustomerDto } from './dto/create.customer.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class CustomerService {
    private stripe: Stripe;
    private apiKey: string;
    private readonly logger = new Logger(CustomerService.name);

    constructor(private readonly config: ConfigService, private readonly prisma: PrismaService){
        if (this.config.get("STRIPE_API_KEY") !== undefined) {
            this.apiKey = this.config.get("STRIPE_API_KEY");

            this.stripe = new Stripe(this.apiKey);

        }
    }

    async createCustomer(data: CreateCustomerDto): Promise<Stripe.Customer> {
        try {
            const customer = await this.stripe.customers.create(data);
            this.prisma.customer.create({
                data: {
                    ...data, id: customer.id, updated_At: new Date()
                }
            });
            return customer;
        } catch(error) {
            this.logger.error("Failed to create customer ", error.stack);
            throw new error;
        }
    }

    async getByIdStripe(id: string) {
        try {
            const customer = await this.stripe.customers.retrieve(id);
            return customer;
        } catch (error) {
            this.logger.error('Failed to retrieve customer from Stripe', error.stack);
            throw new error;
        }
    }

     async getById(id: string) {
        try {
            const customer = await this.prisma.customer.findUniqueOrThrow({where: {id}});
            return customer;
        } catch (error) {
            this.logger.error('Failed to retrieve customer from DB', error.stack);
            throw new error;
        }
    }

    async getListStripe() {
        try {
            const customers = await this.stripe.customers.list();
            return customers;
        } catch (error) {
            this.logger.error('Failed to retrieve list of customers from Stripe', error.stack);
            throw new error;
        }
    }

    async getListDB() {
        try {
            const customers = await this.prisma.customer.findMany();
            return customers;
        } catch (error) {
            this.logger.error('Failed to retrieve list of customers from DB ', error.stack);
            throw new error;
        }
    }

}
