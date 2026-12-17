import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Constants } from '../constants/Constants';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs/internal/Observable';
import { ApiResponseModel } from '../model/Api.Response.Model';
import { ICategory } from '../model/product.model';
import { map } from 'rxjs';

@Service()
export class Product {

    http = inject(HttpClient);

    getAllProducts(): Observable<ApiResponseModel> {
        return this.http.get<ApiResponseModel>(environment.API_URL+Constants.API_ENDPOINTS.ALL_PRODUCTS);
    }

    getAllCategories(): Observable<ICategory[]>{
        return this.http.get<ApiResponseModel>(environment.API_URL+Constants.API_ENDPOINTS.ALL_CATEGORYS).pipe(
            map((result: ApiResponseModel) => result.data)
        )
    }
}
