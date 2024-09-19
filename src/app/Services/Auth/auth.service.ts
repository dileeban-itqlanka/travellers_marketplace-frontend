import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenUrl = 'https://oauth.pp.travelport.com/oauth/oauth20/token' // Use base URL from environment

  constructor(private http: HttpClient) {}

  getToken(): Observable<any> {
    let body = new HttpParams()
    .set('grant_type', 'password')
    .set('username', environment.username)
    .set('password', environment.password)
    .set('client_id', environment.client_id)
    .set('client_secret', environment.client_secret)
    .set('scope', 'openid');

    // Specify Content-Type as 'application/x-www-form-urlencoded'
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'eyJhbGciOiJkaXIiLCJlbmMiOiJBMTI4Q0JDLUhTMjU2IiwianRpIjoiNHR0YjN2YzEwb2w5In0..DPRFJUt0ZDX9x0LN9Ew2iw.uel-2A57ujoLetX90sr4Dvra3e4HQMF-M6KjOYHv1vYewMws3vLMriCbLlgyoVGjGSBNN0NROQ3eV8nWxok8cn9uLIp3wzI2ws2vwSssPVXZcQa21r8WHdfuEeJQDdF1TeKZIxryMoI4lQhscq_Yuf-Bagr3ozZxl8l5qE8kuL-4GJLfs1mr2YzYHaQU-974bXSS44LLAdP7RU1XC8Skt0yYCDX8K4LRh__iOKF-aX_tAmvWI5Q9e0HDV-RRYuZ7zgGvP8fYhUE-IbKwVaXwJtOFvd7A0zqDrpGLWSC2Z-bNwq83mCON_pKszXnJafwwN14M9dqOfIpnzldA70nYSEGbNWVL6n0TpnxLyryGy98lB1oVrEmUIahO5AlN6AXk_zvYLElEWcntQlVF2XH4xJZiNKOVhm_VljiAMuHiexm4sWwdcBytOOUSpDFBeFtgB_xV_8pruZHMcERYdHWDyiXEX5UGkiuFUTvxyKodAWtk8158GhY9vRR7fmODss520PtNUrb6IgR6NicpdT84f3uHO6YToXmgZmg-KpfGYwDgl7OJ5abE_edUwG-dM0yxS_ZiBbTJF_UYoXelVXcGOORLbKP-rT9E5LmTM43DwsPltujNuX7Uj74RVgzvF7a-AZJFLyU3Ozpm1kzJIjXBjcjVlvXcpqx9NcUEY418ZdyFijTkUnrUKGQ5osyLKuWo_2Puo0CKqDcXZvcfShI_q0bQRZk_eL8FoHQvco-Ek6HS430y5W7za6kh-P_k-KU63uLiv6WzZwlsdwhXPLnMEhgs13SwEyrYFpwRSSJGBVWzUpVFoUYerDWFoR4L-nbB1V9uPZJ3lsfkKNaDPAL-MAEwu8xDmFiYcNAVzwZKYW__DgyZ0bdnSYwkiEMcTO0QIJ-ZbT60TTOIIHLLVidzB14d5TLkyVqGvJvcbjc1UeTQKm95JyYOdX-AgBJU-OWuj14XMaLLJLQCInDAS8noQM-fysqwuhErYToifFWUUXvqYEtZsSy8Nt6dcMmZLvCnOwn-1Mqlr62BvDYgGFKwdPx4pB0hVZFwiKdgbEk8-SCoQwliGOb78HerFAynsAsWu1ujtVyJ14caUg_3byyVRo37OHUnisMsl99xNfSBtmhCRp0V0MpSeVJyb25OCsMpihX4-ewQH_6tzzEsUGH8CpmJ_SUCyzULWNPGFaCu-MN210kq87aBFdrkiOuPTObWvncIJKto26EvXpSq9yyc0_jkdD0uJAXEyT07-lPLI0WeS8YJRgORn0xg5mN8aPGcc_-BVq5AY4LsJ7lZq4YbCSpm0UyWOJpk13AP_fHxhjGjaSDCRVrRo6D5-ZxBinjL147KALIGwv1u2alKeYOIC74UQWiTdePqP-FuS_lvnLi9hqgkyzjq-P_q7txa4Dy-6WmVcZHwksYWG_AgxOmMEKx4Y9415x6OoOrHFRmqL3eOCA75V-T9NfdgbYuSAJftL_zDQN4T-j_dvBdA4UilhmDUJchuqWd9M2G_mpLJSLoRX5-pseXIasRcLLFYM0J8XSuho28xgUVZDAhVlpfwZKlEgCCvUT-3Yy7jjuGvr2AvD-Ha_QUC-nfoqJFy1fIxDfNaC05mKNXKyDMCqs_tHeJDAYRCNLVQQSrbTEn7MQt6eWY-0zZYORCz6ZReqj87Fnyb13RRCz5Ahp1ErJpVhnau7Vf9lOJqNTw4BS3ek4OcoNvJFd6A8KU89GW6ELGQe2IiTI6oJJZUog-GKIGELvGbRYGgdwsb6tnyp1kt8uhJZD7Z_-fvLj7-57182v3TGFBYCxec6scizA6DjBPmLZGT5_fvtZvp-Rcjc4VCxq2GG6xNhOaY2qzhN9A1uEo6XrKRLwm4goYch_M3XeOGs7SN3pAi9EgCGVB6m86teYYg-J8FTqIIgJYMB3fQWi4BsxhcWX9UVM2PcPsvzMNcxIIEpBqSQqTHqn9igiwN-0ixSXuapMz2je5CY9TPVdWE7fnPGSTqzgoESKwZhlfjW7QVMgvv50rm8GOI0e-pFVYp2sVYgftw-fmZ8Yky84drcJQpMH1cEXE1fQ9_Cea9svuxt1DTQ2NjefkFBVqW4BzrrpuDRllHSxE6jzh9ls5nxOABsIjVMNBf0VbVHsFnj5jHO8hzwcK0s3_81FazT09xbljZVfakFOYqTXQuEcFc__u8pwQBtTSspzW64WSS0aZltPq94-8LeuUtgeZr54mr1Oc394Uk_wS7FOCdv6wC28WOjhFFFQhobBBjYWXxi3LPJ17v4Rd_RuE1m8gvog-rtxDd4_sZJeKW9588wMXG8TjUJy6QsQtIgKbB2od8k3WOK000cMZfpNfoXGhvRr1O2HXubUA2sFdKkFJCWcKI6HVtvRhfh5v00LE2lxuQpOxM-oL-ywufl9OEQxC1WDrFjn26rIvTup2l_Zu3w8waRSIgQAInsqEh1LE0UgFnqIJeXznHQI4ePxrIY3jkebLS-2bUdyWN4Am_onblR42ekRkw2IxNng5G5__iHfTXgLdHX_iNS0yWKKYcHLAP45VK2smQaaqWBGdzhrNoE71iBiFV85AKjXj_FRpm12UP6k-kYGsJJO2Jn9SuMVhqsoE7fZF3RIARwLXd4aGj5yY8_D3aJz6DeZHTevEVArAbp3p3ZIjiY0SRZWpnobmjNh8.9rYFRNC9EWJ3VeuxhNLOnQ'
    });

    return this.http.post<any>(this.tokenUrl, body.toString(), { headers });
  }

  getTokenAndStore(): Observable<any> {
    return this.getToken().pipe(
      tap((token) => {
        localStorage.setItem('access_token', token.access_token);
      })
    );
  }
}
