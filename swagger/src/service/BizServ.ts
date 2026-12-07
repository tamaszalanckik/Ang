import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Biz } from '../interface/biz';

@Service()
export class BizServ {
    private readonly http = inject(HttpClient);
    private readonly apiURL = "http://172.22.1.193/api/v1/certificates";

    public getAll(): Observable<Biz[]> {
        return this.http.get<Biz[]>(this.apiURL);
    }

    public delete(id: number): Observable<void>{
        return this.http.get<void>(this.apiURL + "/" + id);
    }

    public create(data: {name: string, id: string, date: number}): Observable<void> {
        return this.http.post<void>(this.apiURL, data);
    }
}