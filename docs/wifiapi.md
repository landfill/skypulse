행정안전부_무료와이파이정보 조회서비스

무료와이파이정보 데이터는 고정형 와이파이 중계기를 의미하며 누구나 제한없이 쓸 수 있도록 지방자치단체 등에서 설치한 공공와이파이에 대한 데이터로 설치장소명 및 상세 위치, 소재지 주소 등 기본 정보와 함께 서비스 제공사명, 와이파이 SSID, 설치 시도·시군구 정보와 위·경도 좌표를 통한 위치 정보, 데이터 기준일자 등의 데이터를 제공합니다.
- 공공데이터 제공 표준 기준, 전국 자치단체에서 관리하는 무료 와이파이 정보를 일괄 취합하여 전국 데이터로 제공
- 자료는 동일한 서식과 용어로 정리하여 무료와이파이정보를 일관되게 안내
- 해당 데이터에 대한 추가적인 자료 요청시 지자체 및 소관기관 담당자에게 문의
- 해당 데이터 법령 소관기관 및 문의처 : 과학기술정보통신부
* 좌표계 : WGS(World Geodetic System)84 위경도좌표계 사용

데이터포맷	JSON+XML
End Point	https://apis.data.go.kr/1741000/free_wifi_info
API 환경 또는 API 호출 조건에 따라 인증키가 적용되는 방식이 다를 수 있습니다.
포털에서 제공되는 Encoding/Decoding 된 인증키를 적용하면서 구동되는 키를 사용하시기 바랍니다.
* 향후 포털에서 더 명확한 정보를 제공하기 위해 노력하겠습니다.
일반 인증키
(Encoding)	
kkczjLCsRv2RjL0OJxGRL8DNHJ6BCI8rzOzhv8M8OkL2MEwTfr5R70i1YCy7fMhmRTVvm9AovF%2BmqZjV%2FB6CMA%3D%3D
일반 인증키
(Decoding)	
kkczjLCsRv2RjL0OJxGRL8DNHJ6BCI8rzOzhv8M8OkL2MEwTfr5R70i1YCy7fMhmRTVvm9AovF+mqZjV/B6CMA==

#rq
## 무료 와이파이 정보 API — 요청 파라미터

| 항목명 | 샘플 | 설명 |
|--------|------|------|
| `serviceKey` | — | 공공데이터포털 인증키 |
| `pageNo` | `1` | 페이지 번호 |
| `numOfRows` | `10` | 페이지당 결과 수 (max: 100) |
| `returnType` | `json` | 응답 데이터 타입 |

### 필터 조건 (cond)

| 항목명 | 형식 | 설명 |
|--------|------|------|
| `cond[DAT_UPDT_PNT::GTE]` | `YYYYMMDDHHMMSS` | 데이터 갱신시점 **이상** |
| `cond[DAT_UPDT_PNT::LT]` | `YYYYMMDDHHMMSS` | 데이터 갱신시점 **미만** |
| `cond[LCTN_ROAD_NM_ADDR::LIKE]` | 문자열 | 소재지 도로명주소 **포함** |
| `cond[INSTL_YM::GTE]` | `YYYYMM` | 설치연월 **이상** |
| `cond[OPN_ATMY_GRP_CD::EQ]` | 코드값 | 개방 자치단체코드 **일치** |
| `cond[DAT_CRTR_YMD::GTE]` | `YYYYMMDD` | 데이터 기준일자 **이상** |
| `cond[DAT_CRTR_YMD::LT]` | `YYYYMMDD` | 데이터 기준일자 **미만** |

> 연산자 규칙: `GTE` = 이상(≥) / `LT` = 미만(<) / `LIKE` = 포함 / `EQ` = 일치

#rs
## 무료 와이파이 정보 API — 응답 필드 명세

### 메타 정보

| 필드 | 샘플 | 설명 |
|------|------|------|
| `totalCount` | `91803` | 전체 데이터 건수 |
| `pageNo` | `1` | 현재 페이지 |
| `numOfRows` | `10` | 페이지당 건수 |
| `resultCode` | `0` | 응답 코드 (`0` = 정상) |
| `resultMsg` | `정상` | 응답 메시지 |

### 위치 정보

| 필드 | 샘플 | 설명 |
|------|------|------|
| `WGS84_LAT` | `37.501028` | 위도 (WGS84) |
| `WGS84_LOT` | `126.767667` | 경도 (WGS84) |
| `LCTN_ROAD_NM_ADDR` | `경기도 부천시 중동 1300` | 도로명 주소 |
| `LCTN_LOTNO_ADDR` | `경기도 부천시 중동 1300` | 지번 주소 |
| `INSTL_PLC_DTL` | `경기도 부천시 중동 1300` | 설치 장소 상세 |
| `INSTL_PLC_NM` | `중앙공원_AP#20_무` | 설치 장소명 |
| `INSTL_CTPV_NM` | `경기도` | 설치 시도명 |
| `INSTL_SGG_NM` | `부천시` | 설치 시군구명 |

### WiFi 정보

| 필드 | 샘플 | 설명 |
|------|------|------|
| `WIFI_SSID` | `` | WiFi SSID (비어있는 경우 있음) |
| `INSTL_FCLT_SE_NM` | `편의시설` / `기타` | 설치 시설 구분 |
| `SRVC_PROV_NM` | `부천도시공사` | 서비스 제공사명 |

### 관리 정보

| 필드 | 샘플 | 설명 |
|------|------|------|
| `MNG_NO` | `202638600000700739` | 관리 번호 |
| `MNG_INST_NM` | `부천시 부천도시공사` | 관리 기관명 |
| `MNG_INST_TELNO` | `032-340-0999` | 관리 기관 전화번호 |
| `OPN_ATMY_GRP_CD` | `3860000` | 개방 자치단체 코드 |

### 날짜 정보

| 필드 | 샘플 | 설명 |
|------|------|------|
| `INSTL_YM` | `2023-12` | 설치 연월 |
| `DAT_CRTR_YMD` | `2026-06-01` | 데이터 기준일자 |
| `DAT_UPDT_PNT` | `2026-06-02 21:28:15` | 데이터 갱신시점 |
| `DAT_UPDT_SE` | `I` | 갱신 구분 (`I` = Insert) |
| `LAST_MDFCN_PNT` | `2026-06-01 09:21:10` | 최종 수정시점 |

> **레이더 UI 활용 핵심 필드**: `WGS84_LAT`, `WGS84_LOT`, `INSTL_PLC_NM`, `WIFI_SSID`, `INSTL_FCLT_SE_NM`


#response sample
{"response":{"body":{"dataType":"JSON","items":{"item":[{"DAT_CRTR_YMD":"2026-06-01","DAT_UPDT_PNT":"2026-06-02 21:28:15","DAT_UPDT_SE":"I","INSTL_CTPV_NM":"경기도","INSTL_FCLT_SE_NM":"편의시설","INSTL_PLC_DTL":"경기도 부천시 중동 1300","INSTL_PLC_NM":"중앙공원_AP#20_무","INSTL_SGG_NM":"부천시","INSTL_YM":"2023-12","LAST_MDFCN_PNT":"2026-06-01 09:21:10","LCTN_LOTNO_ADDR":"경기도 부천시 중동 1300","LCTN_ROAD_NM_ADDR":"경기도 부천시 중동 1300","MNG_INST_NM":"부천시 부천도시공사","MNG_INST_TELNO":"032-340-0999","MNG_NO":"202638600000700739","OPN_ATMY_GRP_CD":"3860000","SRVC_PROV_NM":"부천도시공사","WGS84_LAT":"37.501028","WGS84_LOT":"126.767667","WIFI_SSID":""},{"DAT_CRTR_YMD":"2026-06-01","DAT_UPDT_PNT":"2026-06-02 21:28:14","DAT_UPDT_SE":"I","INSTL_CTPV_NM":"경기도","INSTL_FCLT_SE_NM":"기타","INSTL_PLC_DTL":"경기도 부천시 삼정동 285-37","INSTL_PLC_NM":"상살미_AP#12","INSTL_SGG_NM":"부천시","INSTL_YM":"2023-12","LAST_MDFCN_PNT":"2026-06-01 09:21:10","LCTN_LOTNO_ADDR":"경기도 부천시 삼정동 285-37","LCTN_ROAD_NM_ADDR":"경기도 부천시 삼정동 285-37","MNG_INST_NM":"부천시 부천도시공사","MNG_INST_TELNO":"032-340-0999","MNG_NO":"202638600000700675","OPN_ATMY_GRP_CD":"3860000","SRVC_PROV_NM":"부천도시공사","WGS84_LAT":"37.519472","WGS84_LOT":"126.769306","WIFI_SSID":""},{"DAT_CRTR_YMD":"2026-06-01","DAT_UPDT_PNT":"2026-06-02 21:28:14","DAT_UPDT_SE":"I","INSTL_CTPV_NM":"경기도","INSTL_FCLT_SE_NM":"기타","INSTL_PLC_DTL":"경기도 부천시 삼정동 294-6","INSTL_PLC_NM":"상살미_AP#13","INSTL_SGG_NM":"부천시","INSTL_YM":"2023-12","LAST_MDFCN_PNT":"2026-06-01 09:21:10","LCTN_LOTNO_ADDR":"경기도 부천시 삼정동 294-6","LCTN_ROAD_NM_ADDR":"경기도 부천시 삼정동 294-6","MNG_INST_NM":"부천시 부천도시공사","MNG_INST_TELNO":"032-340-0999","MNG_NO":"202638600000700674","OPN_ATMY_GRP_CD":"3860000","SRVC_PROV_NM":"부천도시공사","WGS84_LAT":"37.516778","WGS84_LOT":"126.769278","WIFI_SSID":""},{"DAT_CRTR_YMD":"2026-06-01","DAT_UPDT_PNT":"2026-06-02 21:28:14","DAT_UPDT_SE":"I","INSTL_CTPV_NM":"경기도","INSTL_FCLT_SE_NM":"기타","INSTL_PLC_DTL":"경기도 부천시 삼정동 294","INSTL_PLC_NM":"상살미_AP#14-1","INSTL_SGG_NM":"부천시","INSTL_YM":"2023-12","LAST_MDFCN_PNT":"2026-06-01 09:21:10","LCTN_LOTNO_ADDR":"경기도 부천시 삼정동 294","LCTN_ROAD_NM_ADDR":"경기도 부천시 삼정동 294","MNG_INST_NM":"부천시 부천도시공사","MNG_INST_TELNO":"032-340-0999","MNG_NO":"202638600000700673","OPN_ATMY_GRP_CD":"3860000","SRVC_PROV_NM":"부천도시공사","WGS84_LAT":"37.517306","WGS84_LOT":"126.769333","WIFI_SSID":""},{"DAT_CRTR_YMD":"2026-06-01","DAT_UPDT_PNT":"2026-06-02 21:28:14","DAT_UPDT_SE":"I","INSTL_CTPV_NM":"경기도","INSTL_FCLT_SE_NM":"기타","INSTL_PLC_DTL":"경기도 부천시 삼정동 294","INSTL_PLC_NM":"상살미_AP#14-2","INSTL_SGG_NM":"부천시","INSTL_YM":"2023-12","LAST_MDFCN_PNT":"2026-06-01 09:21:10","LCTN_LOTNO_ADDR":"경기도 부천시 삼정동 294","LCTN_ROAD_NM_ADDR":"경기도 부천시 삼정동 294","MNG_INST_NM":"부천시 부천도시공사","MNG_INST_TELNO":"032-340-0999","MNG_NO":"202638600000700672","OPN_ATMY_GRP_CD":"3860000","SRVC_PROV_NM":"부천도시공사","WGS84_LAT":"37.517306","WGS84_LOT":"126.769333","WIFI_SSID":""},{"DAT_CRTR_YMD":"2026-06-01","DAT_UPDT_PNT":"2026-06-02 21:28:14","DAT_UPDT_SE":"I","INSTL_CTPV_NM":"경기도","INSTL_FCLT_SE_NM":"기타","INSTL_PLC_DTL":"경기도 부천시 삼정동 293","INSTL_PLC_NM":"상살미_AP#15","INSTL_SGG_NM":"부천시","INSTL_YM":"2023-12","LAST_MDFCN_PNT":"2026-06-01 09:21:10","LCTN_LOTNO_ADDR":"경기도 부천시 삼정동 293","LCTN_ROAD_NM_ADDR":"경기도 부천시 삼정동 293","MNG_INST_NM":"부천시 부천도시공사","MNG_INST_TELNO":"032-340-0999","MNG_NO":"202638600000700671","OPN_ATMY_GRP_CD":"3860000","SRVC_PROV_NM":"부천도시공사","WGS84_LAT":"37.516222","WGS84_LOT":"126.769306","WIFI_SSID":""},{"DAT_CRTR_YMD":"2026-06-01","DAT_UPDT_PNT":"2026-06-02 21:28:14","DAT_UPDT_SE":"I","INSTL_CTPV_NM":"경기도","INSTL_FCLT_SE_NM":"기타","INSTL_PLC_DTL":"경기도 부천시 삼정동 286","INSTL_PLC_NM":"상살미_AP#10-2","INSTL_SGG_NM":"부천시","INSTL_YM":"2023-12","LAST_MDFCN_PNT":"2026-06-01 09:21:10","LCTN_LOTNO_ADDR":"경기도 부천시 삼정동 286","LCTN_ROAD_NM_ADDR":"경기도 부천시 삼정동 286","MNG_INST_NM":"부천시 부천도시공사","MNG_INST_TELNO":"032-340-0999","MNG_NO":"202638600000700670","OPN_ATMY_GRP_CD":"3860000","SRVC_PROV_NM":"부천도시공사","WGS84_LAT":"37.518917","WGS84_LOT":"126.767944","WIFI_SSID":""},{"DAT_CRTR_YMD":"2026-06-01","DAT_UPDT_PNT":"2026-06-02 21:28:14","DAT_UPDT_SE":"I","INSTL_CTPV_NM":"경기도","INSTL_FCLT_SE_NM":"기타","INSTL_PLC_DTL":"경기도 부천시 고강동 575","INSTL_PLC_NM":"고강동_AP#12-2","INSTL_SGG_NM":"부천시","INSTL_YM":"2023-12","LAST_MDFCN_PNT":"2026-06-01 09:21:10","LCTN_LOTNO_ADDR":"경기도 부천시 고강동 575","LCTN_ROAD_NM_ADDR":"경기도 부천시 고강동 575","MNG_INST_NM":"부천시 부천도시공사","MNG_INST_TELNO":"032-340-0999","MNG_NO":"202638600000700669","OPN_ATMY_GRP_CD":"3860000","SRVC_PROV_NM":"부천도시공사","WGS84_LAT":"37.52175","WGS84_LOT":"126.82375","WIFI_SSID":""},{"DAT_CRTR_YMD":"2026-06-01","DAT_UPDT_PNT":"2026-06-02 21:28:15","DAT_UPDT_SE":"I","INSTL_CTPV_NM":"경기도","INSTL_FCLT_SE_NM":"편의시설","INSTL_PLC_DTL":"경기도 부천시 중동 1177","INSTL_PLC_NM":"중앙공원_AP#19-1_지","INSTL_SGG_NM":"부천시","INSTL_YM":"2023-12","LAST_MDFCN_PNT":"2026-06-01 09:21:10","LCTN_LOTNO_ADDR":"경기도 부천시 중동 1177","LCTN_ROAD_NM_ADDR":"경기도 부천시 중동 1177","MNG_INST_NM":"부천시 부천도시공사","MNG_INST_TELNO":"032-340-0999","MNG_NO":"202638600000700738","OPN_ATMY_GRP_CD":"3860000","SRVC_PROV_NM":"부천도시공사","WGS84_LAT":"37.499833","WGS84_LOT":"126.765111","WIFI_SSID":""},{"DAT_CRTR_YMD":"2026-06-01","DAT_UPDT_PNT":"2026-06-02 21:28:15","DAT_UPDT_SE":"I","INSTL_CTPV_NM":"경기도","INSTL_FCLT_SE_NM":"편의시설","INSTL_PLC_DTL":"경기도 부천시 중동 1177","INSTL_PLC_NM":"중앙공원_AP#19-3_지","INSTL_SGG_NM":"부천시","INSTL_YM":"2023-12","LAST_MDFCN_PNT":"2026-06-01 09:21:10","LCTN_LOTNO_ADDR":"경기도 부천시 중동 1177","LCTN_ROAD_NM_ADDR":"경기도 부천시 중동 1177","MNG_INST_NM":"부천시 부천도시공사","MNG_INST_TELNO":"032-340-0999","MNG_NO":"202638600000700737","OPN_ATMY_GRP_CD":"3860000","SRVC_PROV_NM":"부천도시공사","WGS84_LAT":"37.499833","WGS84_LOT":"126.765111","WIFI_SSID":""}]},"numOfRows":10,"pageNo":1,"totalCount":91803},"header":{"resultCode":"0","resultMsg":"정상"}}}