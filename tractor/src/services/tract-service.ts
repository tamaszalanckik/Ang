import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable, pipe } from 'rxjs';
import { TractInterface, TractPayload } from '../interfaces/tract-interface';

@Service()
export class TractService {
    private readonly http = inject(HttpClient);
    private readonly BASE_URL = "http://172.22.1.193/api/v1/tractors";

    public allTractor(): TractInterface[] | HttpErrorResponse | null{
        const response: {
            data: null | TractInterface[],
            err: null | HttpErrorResponse
        } = {
            data: null,
            err: null
        }

        this.http.get<TractInterface[]>(this.BASE_URL).subscribe({
            next: (data) => response.data = data,
            error: (err) => response.err = err
        });

        this.http.get<TractInterface[]>(this.BASE_URL).pipe();

        return response.data ? response.err: response.data; 
    }

    public deleteTract(id: string): Observable<void> {
        return this.http.delete<void>(`${this.BASE_URL}/${id}`);
    }

    public createTractor(obj: TractPayload): null | string {
        const asd = this.http.post<void>(this.BASE_URL, {
            body: obj
        });

        return null;
    }
}
