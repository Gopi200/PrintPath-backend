import * as express from 'express';
import { businessmodel } from '../business/model/foo';
import { business } from '../business/service/ServiceFoo';
import { ServiceAdminLogin } from '../business/service/ServiceAdminLogin';


export class FooController {
    public constructor(private fooService: business.ServiceFoo) {

        ServiceAdminLogin.test();


    }
}