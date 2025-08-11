import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class WebService {
    //TODO since this is querying an API I should add error handling and data validation/consider security issues
    private apiUrl = 'https://jsonplaceholder.typicode.com/todos/';

    constructor(private http: HttpClient) {}

    getData(page: number = 1, limit: number = 10): Observable<Todo[]> {
        const params = {
            _page: page.toString(),
            _limit: limit.toString()
        };
        return this.http.get<Todo[]>(this.apiUrl, { params });
    }
}