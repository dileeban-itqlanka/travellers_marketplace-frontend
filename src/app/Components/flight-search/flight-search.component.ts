import {
  Component,
  Inject,
  PLATFORM_ID,
  OnInit,
  ElementRef,
  HostListener,
} from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { UtilityService } from '../../Services/Utility/utility.service';
import { Router, RouterModule } from '@angular/router';
import { FlightService } from '../../Services/Flight/flight.service';
import { HttpClient } from '@angular/common/http';
import { LoaderComponent } from '../loader/loader.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { SharedDataService } from '../../Services/shared/shared-data.service';

@Component({
  selector: 'app-flight-search',
  standalone: true,
  imports: [
    RouterModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatSelectModule,
    CommonModule,
    LoaderComponent,
    MatCheckboxModule,
    MatAutocompleteModule,
    FormsModule,
  ],
  templateUrl: './flight-search.component.html',
  styleUrl: './flight-search.component.scss',
})
export class FlightSearchComponent implements OnInit {
  @HostListener('document:click', ['$event'])
  oneWayForm!: FormGroup;
  returnForm!: FormGroup;
  passengers = {
    adult: 1,
    child: 0,
    infant: 0,
  };
  cabinClasses: string[] = ['Economy', 'Premium Economy', 'Business', 'First'];
  selectedClass = 'Economy';
  isDropdownOpen = false;
  isReturnDropdownOpen = false;
  loading: boolean = false;
  readonly maxAdults = 5;
  readonly maxChildren = 3;
  readonly maxInfants = 2;
  readonly maxStudents = 2;
  airports: any[] = [];
  minDate: Date | undefined;
  totalTravellers = 1;
  departureMatchesDestination: boolean = false;
  departureMatchesReturnDestination: boolean = false;
  warningMessage: string | null = null;
  searchText = '';
  selectedDeparture: string | null = null;
  selectedDepartureCode: string | null = null;
  selectedDestination: string | null = null;
  selectedDestinationCode: string | null = null;

  options = [
    { name: 'Addis Ababa Bole Intl Arpt, Addis Ababa, Ethiopia', code: 'ADD' },
    { name: 'Algiers Houari Boumediene Arpt, Algiers, Algeria', code: 'ALG' },
    { name: 'Auckland Intl Arpt, Auckland, New Zealand', code: 'AKL' },
    { name: 'Baku Heydar Aliyev Intl Arpt, Baku, Azerbaijan', code: 'GYD' },
    { name: 'Barcelona El Prat Arpt, Barcelona, Spain', code: 'BCN' },
    { name: 'Beijing Daxing Intl Arpt, Beijing, China', code: 'PKX' },
    { name: 'Brussels Zaventem Arpt, Brussels, Belgium', code: 'BRU' },
    { name: 'Budapest Ferenc Liszt Intl Arpt, Budapest, Hungary', code: 'BUD' },
    { name: 'Cancún Intl Arpt, Cancún, Mexico', code: 'CUN' },
    {
      name: 'Casablanca Mohammed V Intl Arpt, Casablanca, Morocco',
      code: 'CMN',
    },
    { name: 'Chennai Intl Arpt, Chennai, India', code: 'MAA' },
    { name: 'Dallas/Fort Worth Intl Arpt, Dallas, USA', code: 'DFW' },
    { name: 'Denver Intl Arpt, Denver, USA', code: 'DEN' },
    { name: 'Dublin Intl Arpt, Dublin, Ireland', code: 'DUB' },
    { name: 'Edinburgh Arpt, Edinburgh, UK', code: 'EDI' },
    { name: 'Guangzhou Baiyun Intl Arpt, Guangzhou, China', code: 'CAN' },
    { name: 'Hanoi Noi Bai Intl Arpt, Hanoi, Vietnam', code: 'HAN' },
    {
      name: 'Ho Chi Minh City Tan Son Nhat Intl Arpt, Ho Chi Minh City, Vietnam',
      code: 'SGN',
    },
    {
      name: 'Houston George Bush Intercontinental Arpt, Houston, USA',
      code: 'IAH',
    },
    {
      name: 'Kolkata Netaji Subhash Chandra Bose Intl Arpt, Kolkata, India',
      code: 'CCU',
    },
    { name: 'Kuwait Intl Arpt, Kuwait City, Kuwait', code: 'KWI' },
    { name: 'Lahore Allama Iqbal Intl Arpt, Lahore, Pakistan', code: 'LHE' },
    { name: 'Lyon-Saint Exupéry Arpt, Lyon, France', code: 'LYS' },
    { name: 'Manchester Arpt, Manchester, UK', code: 'MAN' },
    { name: 'Miami Intl Arpt, Miami, USA', code: 'MIA' },
    { name: 'Milan Malpensa Arpt, Milan, Italy', code: 'MXP' },
    {
      name: 'Montréal-Pierre Elliott Trudeau Intl Arpt, Montreal, Canada',
      code: 'YUL',
    },
    { name: 'Moscow Domodedovo Intl Arpt, Moscow, Russia', code: 'DME' },
    { name: 'Oslo Gardermoen Arpt, Oslo, Norway', code: 'OSL' },
    { name: 'Phnom Penh Intl Arpt, Phnom Penh, Cambodia', code: 'PNH' },
    { name: 'Prague Václav Havel Arpt, Prague, Czech Republic', code: 'PRG' },
    { name: 'Reykjavik Keflavik Intl Arpt, Reykjavik, Iceland', code: 'KEF' },
    {
      name: 'Rio de Janeiro Galeão Intl Arpt, Rio de Janeiro, Brazil',
      code: 'GIG',
    },
    { name: 'Riyadh King Khalid Intl Arpt, Riyadh, Saudi Arabia', code: 'RUH' },
    { name: 'Seattle-Tacoma Intl Arpt, Seattle, USA', code: 'SEA' },
    { name: 'Shanghai Pudong Intl Arpt, Shanghai, China', code: 'PVG' },
    { name: 'Shenzhen Baoan Intl Arpt, Shenzhen, China', code: 'SZX' },
    { name: 'Stuttgart Arpt, Stuttgart, Germany', code: 'STR' },
    { name: 'Taiwan Taoyuan Intl Arpt, Taipei, Taiwan', code: 'TPE' },
    { name: 'Tashkent Intl Arpt, Tashkent, Uzbekistan', code: 'TAS' },
    { name: 'Tehran Imam Khomeini Intl Arpt, Tehran, Iran', code: 'IKA' },
    { name: 'Tel Aviv Ben Gurion Intl Arpt, Tel Aviv, Israel', code: 'TLV' },
    { name: 'Vancouver Intl Arpt, Vancouver, Canada', code: 'YVR' },
    { name: 'Venice Marco Polo Arpt, Venice, Italy', code: 'VCE' },
    { name: 'Warsaw Modlin Arpt, Warsaw, Poland', code: 'WMI' },
    { name: 'Wellington Intl Arpt, Wellington, New Zealand', code: 'WLG' },
    { name: 'Zurich Intl Arpt, Zurich, Switzerland', code: 'ZRH' },
    { name: 'Bandaranaike Intl Arpt, Colombo, Sri Lanka', code: 'CMB' },
    { name: 'Colombo, Sri Lanka - All Airports', code: 'CMB' },
    { name: 'Sri Lanka, Sri Lanka - All Airports', code: 'CMB' },
    { name: 'Dubai Intl Arpt, Dubai, UAE', code: 'DXB' },
    { name: 'Heathrow Intl Arpt, London, UK', code: 'LHR' },
    { name: 'John F. Kennedy Intl Arpt, New York, USA', code: 'JFK' },
    { name: 'Chhatrapati Shivaji Intl Arpt, Mumbai, India', code: 'BOM' },
    { name: 'Haneda Intl Arpt, Tokyo, Japan', code: 'HND' },
    { name: 'Sydney Kingsford Smith Arpt, Sydney, Australia', code: 'SYD' },
    { name: 'Frankfurt Intl Arpt, Frankfurt, Germany', code: 'FRA' },
    { name: 'Melbourne Intl Arpt, Melbourne, Australia', code: 'MEL' },
    { name: 'Los Angeles Intl Arpt, Los Angeles, USA', code: 'LAX' },
    { name: "O'Hare Intl Arpt, Chicago, USA", code: 'ORD' },
    { name: 'Malé Intl Arpt, Malé, Maldives', code: 'MLE' },
    { name: 'Hong Kong Intl Arpt, Hong Kong', code: 'HKG' },
    { name: 'Singapore Changi Arpt, Singapore', code: 'SIN' },
    { name: 'Beijing Capital Intl Arpt, Beijing, China', code: 'PEK' },
    { name: 'Incheon Intl Arpt, Seoul, South Korea', code: 'ICN' },
    { name: 'Toronto Pearson Intl Arpt, Toronto, Canada', code: 'YYZ' },
    { name: 'Amsterdam Schiphol Arpt, Amsterdam, Netherlands', code: 'AMS' },
    { name: 'Paris Charles de Gaulle Arpt, Paris, France', code: 'CDG' },
    { name: 'Madrid Barajas Intl Arpt, Madrid, Spain', code: 'MAD' },
    { name: 'Soekarno-Hatta Intl Arpt, Jakarta, Indonesia', code: 'CGK' },
    { name: 'Doha Hamad Intl Arpt, Doha, Qatar', code: 'DOH' },
    { name: 'Zurich Intl Arpt, Zurich, Switzerland', code: 'ZRH' },
    { name: 'Kuala Lumpur Intl Arpt, Kuala Lumpur, Malaysia', code: 'KUL' },
    { name: 'Rome Fiumicino Intl Arpt, Rome, Italy', code: 'FCO' },
    { name: 'Cairo Intl Arpt, Cairo, Egypt', code: 'CAI' },
    { name: 'São Paulo-Guarulhos Intl Arpt, São Paulo, Brazil', code: 'GRU' },
    { name: 'Mexico City Intl Arpt, Mexico City, Mexico', code: 'MEX' },
    {
      name: 'Mumbai Chhatrapati Shivaji Intl Arpt, Mumbai, India',
      code: 'BOM',
    },
    { name: 'Bangkok Suvarnabhumi Arpt, Bangkok, Thailand', code: 'BKK' },
    { name: 'Istanbul Airport, Istanbul, Turkey', code: 'IST' },
    { name: 'Moscow Sheremetyevo Intl Arpt, Moscow, Russia', code: 'SVO' },
    { name: 'Dubai World Central, Dubai, UAE', code: 'DWC' },
    { name: 'San Francisco Intl Arpt, San Francisco, USA', code: 'SFO' },
    { name: 'Seoul Gimpo Intl Arpt, Seoul, South Korea', code: 'GMP' },
    {
      name: 'Jeddah King Abdulaziz Intl Arpt, Jeddah, Saudi Arabia',
      code: 'JED',
    },
    { name: 'Dubai Al Maktoum Intl Arpt, Dubai, UAE', code: 'DWC' },
    {
      name: 'Jakarta Halim Perdanakusuma Intl Arpt, Jakarta, Indonesia',
      code: 'HLP',
    },
    { name: 'Nairobi Jomo Kenyatta Intl Arpt, Nairobi, Kenya', code: 'NBO' },
    { name: 'Cape Town Intl Arpt, Cape Town, South Africa', code: 'CPT' },
    { name: 'Lagos Murtala Muhammed Intl Arpt, Lagos, Nigeria', code: 'LOS' },
    {
      name: 'Buenos Aires Ministro Pistarini Intl Arpt, Buenos Aires, Argentina',
      code: 'EZE',
    },
    { name: 'São Paulo Congonhas Arpt, São Paulo, Brazil', code: 'CGH' },
    { name: 'Kigali Intl Arpt, Kigali, Rwanda', code: 'KGL' },
    { name: 'Lima Jorge Chávez Intl Arpt, Lima, Peru', code: 'LIM' },
    { name: 'Cairo Intl Arpt, Cairo, Egypt', code: 'CAI' },
    { name: 'King Khalid Intl Arpt, Riyadh, Saudi Arabia', code: 'RUH' },
    { name: 'Sharjah Intl Arpt, Sharjah, UAE', code: 'SHJ' },
    { name: 'Munich Intl Arpt, Munich, Germany', code: 'MUC' },
    { name: 'Tegel Intl Arpt, Berlin, Germany', code: 'TXL' },
    { name: 'Los Angeles Long Beach Arpt, Los Angeles, USA', code: 'LGB' },
    { name: 'Chengdu Shuangliu Intl Arpt, Chengdu, China', code: 'CTU' },
    { name: 'Wuhan Tianhe Intl Arpt, Wuhan, China', code: 'WUH' },
    { name: 'Delhi Indira Gandhi Intl Arpt, Delhi, India', code: 'DEL' },
    { name: 'Dusseldorf Intl Arpt, Dusseldorf, Germany', code: 'DUS' },
    { name: 'Vienna Intl Arpt, Vienna, Austria', code: 'VIE' },
    { name: 'Copenhagen Kastrup Intl Arpt, Copenhagen, Denmark', code: 'CPH' },
    { name: 'Bangladesh Shahjalal Intl Arpt, Dhaka, Bangladesh', code: 'DAC' },
    {
      name: 'Porto Alegre Salgado Filho Intl Arpt, Porto Alegre, Brazil',
      code: 'POA',
    },
    { name: 'São Paulo Viracopos Intl Arpt, São Paulo, Brazil', code: 'VCP' },
    { name: 'Geneva Intl Arpt, Geneva, Switzerland', code: 'GVA' },
    { name: 'Lagos Murtala Muhammed Intl Arpt, Lagos, Nigeria', code: 'LOS' },
    {
      name: 'Athens Eleftherios Venizelos Intl Arpt, Athens, Greece',
      code: 'ATH',
    },
    { name: 'Bangkok Don Mueang Intl Arpt, Bangkok, Thailand', code: 'DMK' },
    { name: 'Gatwick Intl Arpt, London, UK', code: 'LGW' },
    {
      name: 'Bucharest Henri Coandă Intl Arpt, Bucharest, Romania',
      code: 'OTP',
    },
    { name: 'Warsaw Chopin Intl Arpt, Warsaw, Poland', code: 'WAW' },
    { name: 'Helsinki-Vantaa Intl Arpt, Helsinki, Finland', code: 'HEL' },
    {
      name: 'Lisbon Humberto Delgado Intl Arpt, Lisbon, Portugal',
      code: 'LIS',
    },
    { name: 'Abu Dhabi Intl Arpt, Abu Dhabi, UAE', code: 'AUH' },
    { name: 'Seoul Incheon Intl Arpt, Seoul, South Korea', code: 'ICN' },
    { name: 'Manila Ninoy Aquino Intl Arpt, Manila, Philippines', code: 'MNL' },
    {
      name: 'Santiago Arturo Merino Benitez Intl Arpt, Santiago, Chile',
      code: 'SCL',
    },
    { name: 'JFK International Arpt, New York, USA', code: 'JFK' },
    { name: 'Chicago Midway Intl Arpt, Chicago, USA', code: 'MDW' },
    { name: 'Newark Liberty Intl Arpt, Newark, USA', code: 'EWR' },
    {
      name: 'Madrid Adolfo Suárez Barajas Intl Arpt, Madrid, Spain',
      code: 'MAD',
    },
    { name: 'Vienna Schwechat Intl Arpt, Vienna, Austria', code: 'VIE' },
    { name: 'Kigali International Arpt, Kigali, Rwanda', code: 'KGL' },
    { name: 'Los Angeles Ontario Intl Arpt, Ontario, USA', code: 'ONT' },
    { name: 'Stockholm Arlanda Intl Arpt, Stockholm, Sweden', code: 'ARN' },
    { name: 'Tokyo Narita Intl Arpt, Tokyo, Japan', code: 'NRT' },
    { name: 'Singapore Changi Arpt, Singapore', code: 'SIN' },
    { name: 'San Salvador Intl Arpt, San Salvador, El Salvador', code: 'SAL' },
    {
      name: 'Medellín José María Córdova Intl Arpt, Medellín, Colombia',
      code: 'MDE',
    },
    {
      name: 'Johannesburg OR Tambo Intl Arpt, Johannesburg, South Africa',
      code: 'JNB',
    },
    {
      name: 'Kingston Norman Manley Intl Arpt, Kingston, Jamaica',
      code: 'KIN',
    },
    { name: 'Accra Kotoka Intl Arpt, Accra, Ghana', code: 'ACC' },
    {
      name: 'Caracas Simón Bolívar Intl Arpt, Caracas, Venezuela',
      code: 'CCS',
    },
    { name: 'Lagos Murtala Muhammed Intl Arpt, Lagos, Nigeria', code: 'LOS' },
    {
      name: 'New Delhi Indira Gandhi Intl Arpt, New Delhi, India',
      code: 'DEL',
    },
    {
      name: 'Athens Eleftherios Venizelos Intl Arpt, Athens, Greece',
      code: 'ATH',
    },
    { name: 'Berlin Brandenburg Arpt, Berlin, Germany', code: 'BER' },
    { name: 'Amman Queen Alia Intl Arpt, Amman, Jordan', code: 'AMM' },
    { name: 'Antalya Intl Arpt, Antalya, Turkey', code: 'AYT' },
    { name: 'Cape Town Intl Arpt, Cape Town, South Africa', code: 'CPT' },
    { name: 'Adelaide Airport, Adelaide, Australia', code: 'ADL' },
    { name: 'Almaty International Airport, Almaty, Kazakhstan', code: 'ALA' },
    {
      name: 'Asunción Silvio Pettirossi International Airport, Asunción, Paraguay',
      code: 'ASU',
    },
    { name: 'Birmingham Airport, Birmingham, UK', code: 'BHX' },
    { name: 'Brisbane Airport, Brisbane, Australia', code: 'BNE' },
    { name: 'Calgary International Airport, Calgary, Canada', code: 'YYC' },
    {
      name: 'Christchurch International Airport, Christchurch, New Zealand',
      code: 'CHC',
    },
    { name: 'Cologne Bonn Airport, Cologne, Germany', code: 'CGN' },
    { name: 'Dallas Love Field, Dallas, USA', code: 'DAL' },
    {
      name: 'Dar es Salaam Julius Nyerere International Airport, Dar es Salaam, Tanzania',
      code: 'DAR',
    },
    { name: 'Edmonton International Airport, Edmonton, Canada', code: 'YEG' },
    { name: 'Fukuoka Airport, Fukuoka, Japan', code: 'FUK' },
    {
      name: 'Guatemala City La Aurora International Airport, Guatemala City, Guatemala',
      code: 'GUA',
    },
    { name: 'Hamburg Airport, Hamburg, Germany', code: 'HAM' },
    { name: 'Hobart International Airport, Hobart, Australia', code: 'HBA' },
    {
      name: 'Honolulu Daniel K. Inouye International Airport, Honolulu, USA',
      code: 'HNL',
    },
    {
      name: 'Kathmandu Tribhuvan International Airport, Kathmandu, Nepal',
      code: 'KTM',
    },
    {
      name: 'Kraków John Paul II International Airport, Kraków, Poland',
      code: 'KRK',
    },
    {
      name: 'King Fahd International Airport, Dammam, Saudi Arabia',
      code: 'DMM',
    },
    { name: 'Luanda Quatro de Fevereiro Airport, Luanda, Angola', code: 'LAD' },
    { name: 'Luxembourg Airport, Luxembourg', code: 'LUX' },
    { name: 'Marrakech Menara Airport, Marrakech, Morocco', code: 'RAK' },
    { name: 'Marseille Provence Airport, Marseille, France', code: 'MRS' },
    {
      name: 'Medina Prince Mohammad bin Abdulaziz Airport, Medina, Saudi Arabia',
      code: 'MED',
    },
    {
      name: 'Montevideo Carrasco International Airport, Montevideo, Uruguay',
      code: 'MVD',
    },
    { name: 'Muscat International Airport, Muscat, Oman', code: 'MCT' },
    { name: 'Nadi International Airport, Nadi, Fiji', code: 'NAN' },
    {
      name: 'Nassau Lynden Pindling International Airport, Nassau, Bahamas',
      code: 'NAS',
    },
    { name: "Nice Côte d'Azur Airport, Nice, France", code: 'NCE' },
    { name: 'Osaka Kansai International Airport, Osaka, Japan', code: 'KIX' },
    {
      name: 'Ottawa Macdonald-Cartier International Airport, Ottawa, Canada',
      code: 'YOW',
    },
    { name: 'Palermo Falcone-Borsellino Airport, Palermo, Italy', code: 'PMO' },
    {
      name: 'Panama City Tocumen International Airport, Panama City, Panama',
      code: 'PTY',
    },
    { name: 'Perth Airport, Perth, Australia', code: 'PER' },
    {
      name: 'Port Louis Sir Seewoosagur Ramgoolam International Airport, Port Louis, Mauritius',
      code: 'MRU',
    },
    {
      name: 'Port Moresby Jacksons International Airport, Port Moresby, Papua New Guinea',
      code: 'POM',
    },
    {
      name: 'Quito Mariscal Sucre International Airport, Quito, Ecuador',
      code: 'UIO',
    },
    { name: 'Riga International Airport, Riga, Latvia', code: 'RIX' },
    {
      name: 'Salt Lake City International Airport, Salt Lake City, USA',
      code: 'SLC',
    },
    { name: 'San Diego International Airport, San Diego, USA', code: 'SAN' },
    {
      name: 'Santorini (Thira) International Airport, Santorini, Greece',
      code: 'JTR',
    },
    { name: 'Sapporo New Chitose Airport, Sapporo, Japan', code: 'CTS' },
    { name: 'Seville San Pablo Airport, Seville, Spain', code: 'SVQ' },
    {
      name: 'St. Louis Lambert International Airport, St. Louis, USA',
      code: 'STL',
    },
    { name: 'Tallinn Airport, Tallinn, Estonia', code: 'TLL' },
    { name: 'Tbilisi International Airport, Tbilisi, Georgia', code: 'TBS' },
    { name: 'Tirana International Airport, Tirana, Albania', code: 'TIA' },
    { name: 'Valencia Airport, Valencia, Spain', code: 'VLC' },
    { name: 'Vilnius International Airport, Vilnius, Lithuania', code: 'VNO' },
    {
      name: 'Hamid Karzai International Airport, Kabul, Afghanistan',
      code: 'KBL',
    },
    {
      name: 'Zvartnots International Airport, Yerevan, Armenia',
      code: 'EVN',
    },
    {
      name: 'Bahrain International Airport, Manama, Bahrain',
      code: 'BAH',
    },
    {
      name: 'Minsk National Airport, Minsk, Belarus',
      code: 'MSQ',
    },
    {
      name: 'Viru Viru International Airport, Santa Cruz, Bolivia',
      code: 'VVI',
    },
    {
      name: 'Sir Seretse Khama International Airport, Gaborone, Botswana',
      code: 'GBE',
    },
    {
      name: 'Ouagadougou Airport, Ouagadougou, Burkina Faso',
      code: 'OUA',
    },
    {
      name: 'Bujumbura International Airport, Bujumbura, Burundi',
      code: 'BJM',
    },
    {
      name: 'Bangui M\'Poko International Airport, Bangui, Central African Republic',
      code: 'BGF',
    },
    {
      name: 'N\'Djamena International Airport, N\'Djamena, Chad',
      code: 'NDJ',
    },
    {
      name: 'Maya-Maya Airport, Brazzaville, Republic of the Congo',
      code: 'BZV',
    },
    {
      name: 'Juan Santamaría International Airport, San José, Costa Rica',
      code: 'SJO',
    },
    {
      name: 'José Martí International Airport, Havana, Cuba',
      code: 'HAV',
    },
    {
      name: 'Larnaca International Airport, Larnaca, Cyprus',
      code: 'LCA',
    },
    {
      name: 'Djibouti–Ambouli International Airport, Djibouti',
      code: 'JIB',
    },
    {
      name: 'Las Américas International Airport, Santo Domingo, Dominican Republic',
      code: 'SDQ',
    },
    {
      name: 'Mariscal Sucre International Airport, Quito, Ecuador',
      code: 'UIO',
    },
    {
      name: 'Asmara International Airport, Asmara, Eritrea',
      code: 'ASM',
    },
    {
      name: 'King Mswati III International Airport, Manzini, Eswatini',
      code: 'SHO',
    },
    {
      name: 'Nadi International Airport, Nadi, Fiji',
      code: 'NAN',
    },
    {
      name: 'Léon-Mba International Airport, Libreville, Gabon',
      code: 'LBV',
    },
    {
      name: 'La Aurora International Airport, Guatemala City, Guatemala',
      code: 'GUA',
    },
    {
      name: 'Conakry International Airport, Conakry, Guinea',
      code: 'CKY',
    },
    {
      name: 'Ramón Villeda Morales International Airport, San Pedro Sula, Honduras',
      code: 'SAP',
    },
    {
      name: 'Baghdad International Airport, Baghdad, Iraq',
      code: 'BGW',
    },
    {
      name: 'Nursultan Nazarbayev International Airport, Nur-Sultan, Kazakhstan',
      code: 'NQZ',
    },
    {
      name: 'Manas International Airport, Bishkek, Kyrgyzstan',
      code: 'FRU',
    },
    {
      name: 'Wattay International Airport, Vientiane, Laos',
      code: 'VTE',
    },
    {
      name: 'Beirut–Rafic Hariri International Airport, Beirut, Lebanon',
      code: 'BEY',
    },
    {
      name: 'Roberts International Airport, Monrovia, Liberia',
      code: 'ROB',
    },
    {
      name: 'Tripoli International Airport, Tripoli, Libya',
      code: 'TIP',
    },
    {
      name: 'Vilnius International Airport, Vilnius, Lithuania',
      code: 'VNO',
    },
    {
      name: 'Luxembourg Airport, Luxembourg City, Luxembourg',
      code: 'LUX',
    },
    {
      name: 'Ivato International Airport, Antananarivo, Madagascar',
      code: 'TNR',
    },
    {
      name: 'Lilongwe International Airport, Lilongwe, Malawi',
      code: 'LLW',
    },
    {
      name: 'Modibo Keita International Airport, Bamako, Mali',
      code: 'BKO',
    },
    {
      name: 'Malta International Airport, Luqa, Malta',
      code: 'MLA',
    },
    {
      name: 'Nouakchott–Oumtounsy International Airport, Nouakchott, Mauritania',
      code: 'NKC',
    },
    {
      name: 'Sir Seewoosagur Ramgoolam International Airport, Port Louis, Mauritius',
      code: 'MRU',
    },
    {
      name: 'Chișinău International Airport, Chișinău, Moldova',
      code: 'KIV',
    },
    {
      name: 'Chinggis Khaan International Airport, Ulaanbaatar, Mongolia',
      code: 'UBN',
    },
    {
      name: 'Podgorica Airport, Podgorica, Montenegro',
      code: 'TGD',
    },
    {
      name: 'Maputo International Airport, Maputo, Mozambique',
      code: 'MPM',
    },
    {
      name: 'Yangon International Airport, Yangon, Myanmar',
      code: 'RGN',
    },
    {
      name: 'Hosea Kutako International Airport, Windhoek, Namibia',
      code: 'WDH',
    },
    {
      name: 'Tribhuvan International Airport, Kathmandu, Nepal',
      code: 'KTM',
    },
    {
      name: 'Augusto C. Sandino International Airport, Managua, Nicaragua',
      code: 'MGA',
    },
    {
      name: 'Diori Hamani International Airport, Niamey, Niger',
      code: 'NIM',
    },
    {
      name: 'Muscat International Airport, Muscat, Oman',
      code: 'MCT',
    },
    {
      name: 'Roman Tmetuchl International Airport, Koror, Palau',
      code: 'ROR',
    },
    {
      name: 'Tocumen International Airport, Panama City, Panama',
      code: 'PTY',
    },
    {
      name: 'Silvio Pettirossi International Airport, Asunción, Paraguay',
      code: 'ASU',
    },
    {
      name: 'Kigali International Airport, Kigali, Rwanda',
      code: 'KGL',
    },
    {
      name: 'Blaise Diagne International Airport, Dakar, Senegal',
      code: 'DSS',
    },
    {
      name: 'Belgrade Nikola Tesla Airport, Belgrade, Serbia',
      code: 'BEG',
    },
    {
      name: 'M. R. Štefánik Airport, Bratislava, Slovakia',
      code: 'BTS',
    },
    {
      name: 'Ljubljana Jože Pučnik Airport, Ljubljana, Slovenia',
      code: 'LJU',
    },
    {
      name: 'Khartoum International Airport, Khartoum, Sudan',
      code: 'KRT',
    },
    {
      name: 'Damascus International Airport, Damascus, Syria',
      code: 'DAM',
    },
    {
      name: 'Julius Nyerere International Airport, Dar es Salaam, Tanzania',
      code: 'DAR',
    },
    {
      name: 'Lomé–Tokoin International Airport, Lomé, Togo',
      code: 'LFW',
    },
    {
      name: 'Piarco International Airport, Port of Spain, Trinidad and Tobago',
      code: 'POS',
    },
    {
      name: 'Tunis–Carthage International Airport, Tunis, Tunisia',
      code: 'TUN',
    },
    {
      name: 'Ashgabat International Airport, Ashgabat, Turkmenistan',
      code: 'ASB',
    },
    {
      name: 'Entebbe International Airport, Entebbe, Uganda',
      code: 'EBB',
    },
    {
      name: 'Carrasco International Airport, Montevideo, Uruguay',
      code: 'MVD',
    },
    {
      name: 'Kenneth Kaunda International Airport, Lusaka, Zambia',
      code: 'LUN',
    },
    {
      name: 'Robert Gabriel Mugabe International Airport, Harare, Zimbabwe',
      code: 'HRE',
    }
  ];

  filteredOptions: { name: string; code: string }[] = [...this.options];
  selectedOption: string | null = null;
  showDropdown: boolean = false;

  constructor(
    private flightService: FlightService,
    private utilityService: UtilityService,
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private fb: FormBuilder,
    private shared: SharedDataService,
    private elementRef: ElementRef
  ) {}

  ngOnInit(): void {
    this.initializeForms();
    this.fetch();
    this.minDate = new Date();

    this.oneWayForm.valueChanges.subscribe((values) => {
      if (values) {
        const { onewaydeparture, onewaydestination } = values || {};
        this.departureMatchesDestination =
          onewaydeparture && onewaydestination
            ? onewaydeparture === onewaydestination
            : false;
      }
    });

    this.returnForm.valueChanges.subscribe((values) => {
      if (values) {
        const { returndeparture, returndestination } = values || {};
        this.departureMatchesReturnDestination =
          returndeparture && returndestination
            ? returndeparture === returndestination
            : false;
      }
    });
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event): void {
    if (
      this.isDropdownOpen &&
      !this.elementRef.nativeElement.contains(event.target)
    ) {
      this.isDropdownOpen = false;
    }
  }

  fetch() {
    this.utilityService.fetchAirports().subscribe(
      (data) => {
        this.airports = data;
      },
      (error) => {
        console.error('Error fetching airport data', error);
      }
    );
  }

  initializeForms() {
    this.oneWayForm = this.fb.group({
      onewaydeparture: ['', Validators.required],
      onewaydestination: ['', Validators.required],
      onewaydepartureDate: ['', Validators.required],
      onewayflexibility: [0],
      onewaydirectFlights: [false],
      passengers: this.fb.group(
        {
          adult: [1],
          child: [0],
          infant: [0],
          student: [0],
        },
        { validators: this.passengerValidator() }
      ),
      selectedClass: [this.selectedClass],
    });

    this.returnForm = this.fb.group({
      returndeparture: ['', Validators.required],
      returndestination: ['', Validators.required],
      returndepartureDate: ['', Validators.required],
      returnreturnDate: ['', Validators.required],
      returnflexibility: [0],
      returndirectFlights: [false],
      passengers: this.fb.group(
        {
          adult: [1],
          child: [0],
          infant: [0],
          student: [0],
        },
        { validators: this.passengerValidator() }
      ),
      selectedClass: [this.selectedClass],
    });
  }

  passengerValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const passengers = control.value;
      const totalPassengers =
        (passengers.adult || 0) +
        (passengers.child || 0) +
        (passengers.infant || 0) +
        (passengers.student || 0);

      return totalPassengers >= 1 ? null : { noPassengers: true }; // Return error if no passengers
    };
  }

  onSubmitOneWay(): void {
    if (this.oneWayForm.invalid) {
      alert('Please fill in all required fields before submitting.');
      this.oneWayForm.markAllAsTouched(); // Highlight errors
      return;
    }

    const departureField = this.oneWayForm.get('onewaydeparture')?.value;
    const destinationField = this.oneWayForm.get('onewaydestination')?.value;

    if (
      departureField &&
      destinationField &&
      departureField === destinationField
    ) {
      alert('Departure and Destination cannot be the same.');
      this.oneWayForm
        .get('onewaydestination')
        ?.setErrors({ sameAsDeparture: true });
      return; // Prevent submission
    }

    console.log(this.oneWayForm.value);
    this.loading = true; // Start loading

    // Format data
    const formattedData = {
      ...this.oneWayForm.value,
      departureDate: this.formatDate(this.oneWayForm.value.onewaydepartureDate),
      passengers: {
        adult: this.oneWayForm.get(['passengers', 'adult'])?.value || 0,
        child: this.oneWayForm.get(['passengers', 'child'])?.value || 0,
        infant: this.oneWayForm.get(['passengers', 'infant'])?.value || 0,
        student: this.oneWayForm.get(['passengers', 'student'])?.value || 0,
      },
    };

    this.shared.setPassengerData(formattedData.passengers);

    // Call flight service to book flight
    this.flightService.bookOneWayFlight(formattedData).subscribe(
      (results) => {
        this.loading = false;

        this.flightService.setFlightData({
          results: results,
          formattedData: formattedData,
        });

        // Navigate only if the user is NOT already on the results page
        if (this.router.url !== '/result') {
          this.router.navigate(['/result'], {
            state: { data: results, formattedData: formattedData },
            replaceUrl: true,
          });
        }
      },
      (error) => {
        this.loading = false;
        alert(
          'An error occurred while searching for flights. Please try again.'
        );
        console.error('Error searching flights:', error);
      }
    );
  }

  private formatDate(date: Date): string {
    const istDate = new Date(date.getTime() + (5 * 3600 + 30 * 60) * 1000);
    const dateString = istDate.toISOString().slice(0, 10);
    return dateString;
  }

  onSubmitReturn(): void {
    if (this.returnForm.valid) {
      this.loading = true; // Start loading
      const departureDate = new Date(this.returnForm.value.returndepartureDate);
      const returnDate = new Date(this.returnForm.value.returnreturnDate);

      if (returnDate <= departureDate) {
        console.error('Return date must be greater than departure date.');
        alert('Return date must be after the departure date.');
        return;
      }

      const formattedData = {
        ...this.returnForm.value,
        departureDate: this.formatDate(
          this.returnForm.value.returndepartureDate
        ),
        returnDate: this.formatDate(this.returnForm.value.returnreturnDate),
        passengers: {
          adult: this.returnForm.get(['passengers', 'adult'])?.value || 0,
          child: this.returnForm.get(['passengers', 'child'])?.value || 0,
          infant: this.returnForm.get(['passengers', 'infant'])?.value || 0,
          student: this.returnForm.get(['passengers', 'student'])?.value || 0,
        },
      };
      const departure = this.returnForm.get('returndeparture')?.value;
      const destination = this.returnForm.get('returndestination')?.value;

      if (departure && destination && departure === destination) {
        console.warn('Departure and Destination are the same.');
        this.returnForm
          .get('returndestination')
          ?.setErrors({ sameAsDeparture: true });
        return; // Prevent submission
      }

      this.shared.setPassengerData(formattedData.passengers);
      this.flightService.bookReturnFlight(formattedData).subscribe(
        (results) => {
          this.loading = false; // Stop loading

          this.flightService.setFlightData({
            results: results,
            formattedData: formattedData,
          });

          // Navigate only if the user is NOT already on the results page
          if (this.router.url !== '/result') {
            this.router.navigate(['/result'], {
              state: { data: results, formattedData: formattedData },
              replaceUrl: true,
            });
          }
        },
        (error) => {
          console.error('Error searching return flights:', error);
          alert('Failed to search return flights. Please try again.');
        }
      );
    } else {
      console.error('Return form is invalid');
      alert('Please fill out all required fields.');
    }
  }

  increment(type: string, form: FormGroup): void {
    const control = form.get(['passengers', type]);
    const adultControl = form.get(['passengers', 'adult']);

    if (control) {
      if (type === 'infant' && (adultControl?.value || 0) === 0) {
        this.warningMessage =
          'An infant must be accompanied by at least one adult.';
        setTimeout(() => (this.warningMessage = null), 3000); // Clear message after 3 seconds
        return;
      }

      control.setValue(control.value + 1);
      this.updateTotalTravellers(form);
    }
  }

  decrement(type: string, form: FormGroup): void {
    const control = form.get(['passengers', type]);
    const infantControl = form.get(['passengers', 'infant']);
    const adultControl = form.get(['passengers', 'adult']);

    if (control && control.value > 0) {
      if (
        type === 'adult' &&
        control.value === 1 &&
        (infantControl?.value || 0) > 0
      ) {
        this.warningMessage =
          'You cannot remove the last adult when there are infants.';
        setTimeout(() => (this.warningMessage = null), 3000); // Clear message after 3 seconds
        return;
      }

      control.setValue(control.value - 1);
      this.updateTotalTravellers(form);
    }
  }

  updateTotalTravellers(form: FormGroup): void {
    const passengers = form.get('passengers')?.value;
    this.totalTravellers =
      passengers.adult +
      passengers.child +
      passengers.infant +
      passengers.student;
  }

  selectClass(cabinClass: string, form: FormGroup): void {
    form.get('selectedClass')?.setValue(cabinClass);
    this.selectedClass = cabinClass;
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  toggleReturnDropdown(): void {
    this.isReturnDropdownOpen = !this.isReturnDropdownOpen;
  }

  toggleDropdownn(show: boolean) {
    this.showDropdown = show;
  }

  filterOptions(event: Event): void {
    const input = event.target as HTMLInputElement; // Cast to HTMLInputElement
    if (input && input.value) {
      // Perform the filtering logic here
      this.filteredOptions = this.options.filter(
        (option) =>
          option.name.toLowerCase().includes(input.value.toLowerCase()) ||
          option.code.toLowerCase().includes(input.value.toLowerCase())
      );
    }
  }

  selectOption(option: any, type: string): void {
    if (type === 'departure') {
      this.selectedDeparture = option.name; // Set the name to display
      this.selectedDepartureCode = option.code; // Set the code for backend usage
    } else if (type === 'destination') {
      this.selectedDestination = option.name; // Set the name to display
      this.selectedDestinationCode = option.code; // Set the code for backend usage
    }
  }
}
