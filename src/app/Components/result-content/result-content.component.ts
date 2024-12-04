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

@Component({
  selector: 'app-result-content',
  standalone: true,
  imports: [
    ResultItemsComponent,
    CommonModule,
    MatDividerModule,
    MatExpansionModule,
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

  constructor(public dialog: MatDialog) {}

  ngOnInit(): void {
    if (this.searchResults) {
      this.flightOptions = this.searchResults.CatalogProductOfferingsResponse;
      this.transactionId =
        this.searchResults.CatalogProductOfferingsResponse.transactionId;
      this.flightOptions.CatalogProductOfferings.CatalogProductOffering.forEach(
        (CatalogProductOffering: any) => {
          const flightRefs =
            CatalogProductOffering.ProductBrandOptions.flightRefs; // ["s1", "s2"]
          const referenceList = this.searchResults.ReferenceList[0].Flight; // Array of flight details

          // Filter flight details matching the flightRefs
          const matchedFlights = flightRefs.map((ref:any) => {
            return referenceList.find((flight:any) => flight.id === ref);
          });

          CatalogProductOffering.ProductBrandOptions.ProductBrandOffering.foreeach((BrandOffering:any) =>{
            const BrandRef = BrandOffering.Brand.BrandRef;
            const referenceList = this.searchResults.ReferenceList[3].Brand

            // Filter Brand details matching the brandRefs
            const matchedBrand = BrandRef.map((ref: any) => {
              return referenceList.find((brand: any) => brand.id === ref);
            })

            const ProductRef = BrandOffering.Product.productRef;
            const ReferenceProduct = this.searchResults.ReferenceList[1].Product;

            const matchedProduct = ProductRef.map((ref: any) => {
              return ReferenceProduct.find((product:any) => product.id === ProductRef)
            })

            const TermsRef = BrandOffering.TermsAndConditions.termsAndConditionsRef;
            const ReferenceTermsList = this.searchResults.ReferenceList[2].TermsAndConditions;

            const matchedTerms = BrandOffering.TermsRef.map((terms: any) => {
              return ReferenceTermsList.find((term: any) => term.id === TermsRef)
            })
          })
        }
      );
    } else {
      //put a proper validation with result message
      console.log('error no flights');
    }
  }
}
