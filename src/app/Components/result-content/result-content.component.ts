import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import {
  MatAccordion,
  MatExpansionModule,
  MatExpansionPanel,
} from '@angular/material/expansion';
import { MatDialog } from '@angular/material/dialog';
import { ResultItemsComponent } from '../result-items/result-items.component';
import { BaggageConditionsDialogComponent } from '../baggage-conditions-dialog/baggage-conditions-dialog.component';
import { Observable } from 'rxjs/internal/Observable';
import { HttpClient } from '@angular/common/http';
import { ResultSidebarComponent } from "../result-sidebar/result-sidebar.component";

@Component({
  selector: 'app-result-content',
  standalone: true,
  imports: [
    ResultItemsComponent,
    CommonModule,
    MatDividerModule,
    MatExpansionModule,
    ResultSidebarComponent
],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './result-content.component.html',
  styleUrls: ['./result-content.component.scss'],
})
export class ResultContentComponent implements OnInit {
  @ViewChild('accordion') accordion!: MatAccordion;
  @ViewChild('tariffPanel') tariffPanel!: MatExpansionPanel;
  allPanelsExpanded = false;
  panelState: boolean[] = [];
  tariffPanelState: boolean[] = [];
  flightOptions: any;
  @Input() searchResults: any;
  transactionId: any;
  data$: Observable<any[]> | undefined;

  constructor(public dialog: MatDialog, private http: HttpClient) {
    this.http.get<any[]>('../../../assets/data.json').subscribe(
      (data) => {
        this.flightOptions = data;
        console.log("Demo data:", this.flightOptions); // Logs the fetched data
      },
      (error) => {
        console.error("Error fetching data:", error); // Logs any errors
      }
    );
  }

  ngOnInit(): void {

    // if(this.searchResults.CatalogProductOfferingsResponse.Result["@type"] === "Result"){
    //   const catalogProductOfferings =  this.searchResults.CatalogProductOfferingsResponse.CatalogProductOfferings?.CatalogProductOffering;
    //   this.transactionId = this.searchResults.CatalogProductOfferingsResponse.transactionId;
    //   const brandReferenceList = this.searchResults?.CatalogProductOfferingsResponse.ReferenceList?.[3]?.Brand || [];
    //   const ReferenceTermsList = this.searchResults?.CatalogProductOfferingsResponse.ReferenceList?.[2]?.TermsAndConditions || [];
    //   const ReferenceProductList = this.searchResults?.CatalogProductOfferingsResponse.ReferenceList?.[1]?.Product || [];

    //   catalogProductOfferings.forEach((CatalogProductOffering: any) => {
    //      const flightRefs = CatalogProductOffering?.ProductBrandOptions[0]?.flightRefs || [];
    //      const referenceListFlight = this.searchResults.CatalogProductOfferingsResponse.ReferenceList?.[0]?.Flight || [];

    //       const matchedFlights = Array.isArray(flightRefs)? flightRefs.map((ref: any) =>
    //         referenceListFlight.find((flight: any) => flight.id === ref)
    //           )
    //         : [];

    //       CatalogProductOffering.MatchedFlights = matchedFlights;
    //       // console.log("matchedflights", matchedFlights);

    //       const productBrandOfferings = CatalogProductOffering?.ProductBrandOptions || [];
    //       // console.log("brandrefs", productBrandOfferings);

    //         if (Array.isArray(productBrandOfferings)) {
    //           productBrandOfferings.forEach((BrandOffering: any) => {
    //             // Match brands
    //             //  console.log("brandrefsSINGLE", BrandOffering);

    //             const BrandReff = BrandOffering?.ProductBrandOffering || [];
    //             // console.log("brandref code", BrandReff);

    //             if (Array.isArray(BrandReff)) {
    //               BrandReff.forEach((brand: any) => {
    //                 const brandmapref = brand?.Brand?.BrandRef || "b0";
    //                 //  console.log("brand code", brandmapref);
    //                 // console.log("brandlist", brandReferenceList);
    //                 const matchedBrand = Array.isArray(brandmapref)? brandmapref.map((ref: any) => brandReferenceList.find((brand: any) => brand.id === ref))
    //                 : brandReferenceList.find((brand: any) => brand.id === brandmapref); // Fallback for non-array BrandRef

    //               // Ensure MatchedBrands is an array, even if a single brand is matched
    //               BrandOffering.MatchedBrands = Array.isArray(matchedBrand) ? matchedBrand : [matchedBrand];
    //               BrandOffering.MatchedBrands = matchedBrand;


    //               const TermsRef = brand?.TermsAndConditions?.termsAndConditionsRef || [];
    //               const matchedTerm = Array.isArray(TermsRef)? TermsRef.map((ref: any) => ReferenceTermsList.find((Term: any) => Term.id === ref))
    //               : ReferenceTermsList.find((Term: any) => Term.id === TermsRef);
    //                BrandOffering.MatchedTerms = matchedTerm;

    //                       // Match products
    //                       const ProductRef = brand?.Product?.[0]?.productRef || null;
    //                         const matchedProduct = Array.isArray(ProductRef)? ProductRef.map((ref: any) => ReferenceProductList.find((Product: any) => Product.id === ref))
    //                         : ReferenceProductList.find((Product: any) => Product.id === ProductRef);
    //                       BrandOffering.MatchedProducts = matchedProduct;
    //               })
    //             }
    //       });
    //     // } else {
    //     //   console.warn(
    //     //     'ProductBrandOffering is not an array or is undefined:',
    //     //     productBrandOfferings
    //     //   );
    //     }
    //    });
    //    this.flightOptions = this.searchResults.CatalogProductOfferingsResponse;
    // }
    // else{
    //   console.log("No Flight Results for your Requirements");
    // }
  }
}
