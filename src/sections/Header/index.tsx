import { Navbar } from "@/sections/Header/components/Navbar";

export const Header = () => {
  return (
    <header className="sticky box-border caret-transparent z-50 left-0 top-0 bg-transparent">
      <Navbar />
      <div className="absolute text-white/80 bg-sky-950 box-border caret-transparent hidden grid-rows-[0fr] w-full top-full md:grid">
        <div className="box-border caret-transparent min-h-0 min-w-0 overflow-hidden md:min-h-[auto] md:min-w-[auto]">
          <div className="box-border caret-transparent flex max-w-[1440px] w-full mx-auto">
            <ul className="box-border caret-transparent flex flex-col shrink-0 list-none max-w-[310px] min-h-0 min-w-0 w-full pl-0 border-r border-solid border-white md:min-h-[auto] md:min-w-[auto]">
              <li className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <button
                  type="button"
                  role="tab"
                  className="text-white items-center bg-sky-500/10 caret-transparent gap-x-3 flex justify-end gap-y-3 text-center w-full px-5 py-3"
                >
                  <span className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                    Local eSIMs
                  </span>
                  <img
                    src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-8.svg"
                    alt="Icon"
                    className="box-border caret-transparent h-4 w-4"
                  />
                </button>
              </li>
              <li className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <button
                  type="button"
                  role="tab"
                  className="items-center bg-transparent caret-transparent gap-x-3 flex justify-end gap-y-3 text-center w-full px-5 py-3"
                >
                  <span className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                    Regional eSIMs
                  </span>
                  <img
                    src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-9.svg"
                    alt="Icon"
                    className="box-border caret-transparent h-4 w-4"
                  />
                </button>
              </li>
            </ul>
            <div className="box-border caret-transparent basis-[0%] grow min-h-0 min-w-0 px-5 py-[11px] md:min-h-[auto] md:min-w-[auto]">
              <div className="box-border caret-transparent flex flex-col min-h-[360px] gap-y-5 w-full">
                <div className="items-center box-border caret-transparent gap-x-5 flex min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                  <span className="font-semibold box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                    All Destinations
                  </span>
                  <ul className="box-border caret-transparent gap-x-8 flex flex-wrap list-none min-h-0 min-w-0 gap-y-8 pl-0 md:min-h-[auto] md:min-w-[auto]">
                    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                      <button
                        type="button"
                        className="text-white text-[15px] bg-sky-500 caret-transparent leading-[22px] text-center text-nowrap border px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                      >
                        A - E
                      </button>
                    </li>
                    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                      <button
                        type="button"
                        className="text-[15px] bg-transparent caret-transparent leading-[22px] text-center text-nowrap border px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                      >
                        F - I
                      </button>
                    </li>
                    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                      <button
                        type="button"
                        className="text-[15px] bg-transparent caret-transparent leading-[22px] text-center text-nowrap border px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                      >
                        J - O
                      </button>
                    </li>
                    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                      <button
                        type="button"
                        className="text-[15px] bg-transparent caret-transparent leading-[22px] text-center text-nowrap border px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                      >
                        P - S
                      </button>
                    </li>
                    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                      <button
                        type="button"
                        className="text-[15px] bg-transparent caret-transparent leading-[22px] text-center text-nowrap border px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                      >
                        T - Z
                      </button>
                    </li>
                  </ul>
                </div>
                <div className="box-border caret-transparent flex basis-[0%] flex-col grow justify-between min-h-0 min-w-0 gap-y-5 md:min-h-[auto] md:min-w-[auto]">
                  <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                    <div className="box-border caret-transparent">
                      <ul className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(5,minmax(0px,1fr))] list-none gap-y-2.5 w-full pl-0">
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/albania-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Albania
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/algeria-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Algeria
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/andorra-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Andorra
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/anguilla-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Anguilla
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/antigua-and-barbuda-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Antigua and Barbuda
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/argentina-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Argentina
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/armenia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Armenia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/aruba-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Aruba
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/australia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Australia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/austria-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Austria
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/azerbaijan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Azerbaijan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/bahrain-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Bahrain
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/bangladesh-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Bangladesh
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/barbados-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Barbados
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/belarus-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Belarus
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/belgium-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Belgium
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/bermuda-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Bermuda
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/bosnia-and-herzegovina-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Bosnia and Herzegovina
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/brazil-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Brazil
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/brunei-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Brunei
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/bulgaria-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Bulgaria
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/cambodia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Cambodia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/cameroon-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Cameroon
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/canada-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Canada
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/cayman-islands-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Cayman Islands
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/chad-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Chad
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/chile-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Chile
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/china-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            China
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/colombia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Colombia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/congo-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Congo Dem. Rep
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/congo-republic-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Republic of the Congo
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/costa-rica-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Costa Rica
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/cote-d-ivoire-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Cote d&#39;Ivoire
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/croatia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Croatia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/cyprus-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Cyprus
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/czech-republic-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Czech Republic
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/denmark-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Denmark
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/dominica-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Dominica
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/dominican-republic-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Dominican Republic
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/ecuador-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Ecuador
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/egypt-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Egypt
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/el-salvador-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            El Salvador
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/estonia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Estonia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/eswatini-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Eswatini
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="box-border caret-transparent hidden">
                      <ul className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(5,minmax(0px,1fr))] list-none gap-y-2.5 w-full pl-0">
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/faroe-islands-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Faroe Islands
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/fiji-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Fiji
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/finland-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Finland
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/france-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            France
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/french-guiana-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            French Guiana
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/gabon-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Gabon
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/georgia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Georgia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/germany-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Germany
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/ghana-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Ghana
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/gibraltar-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Gibraltar
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/greece-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Greece
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/grenada-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Grenada
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/guadeloupe-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Guadeloupe
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/guam-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Guam
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/guatemala-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Guatemala
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/guernsey-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Guernsey
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/guyana-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Guyana
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/haiti-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Haiti
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/honduras-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Honduras
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/hong-kong-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Hong Kong
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/hungary-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Hungary
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/iceland-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Iceland
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/india-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            India
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/indonesia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Indonesia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/ireland-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Ireland
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/isle-of-man-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Isle of Man
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/israel-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Israel
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/italy-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Italy
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="box-border caret-transparent hidden">
                      <ul className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(5,minmax(0px,1fr))] list-none gap-y-2.5 w-full pl-0">
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/japan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Japan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/jersey-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Jersey
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/jordan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Jordan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/kazakhstan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Kazakhstan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/kenya-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Kenya
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/kosovo-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Kosovo
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/kuwait-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Kuwait
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/kyrgyzstan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Kyrgyzstan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/laos-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Laos
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/latvia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Latvia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/liberia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Liberia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/liechtenstein-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Liechtenstein
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/lithuania-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Lithuania
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/luxembourg-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Luxembourg
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/macau-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Macau
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/madagascar-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Madagascar
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/malawi-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Malawi
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/malaysia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Malaysia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/malta-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Malta
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/martinique-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Martinique
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/mauritius-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Mauritius
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/mexico-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Mexico
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/moldova-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Moldova
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/mongolia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Mongolia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/montenegro-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Montenegro
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/morocco-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Morocco
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/mozambique-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Mozambique
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/nepal-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Nepal
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/netherlands-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Netherlands
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/new-zealand-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            New Zealand
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/nicaragua-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Nicaragua
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/niger-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Niger
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/nigeria-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Nigeria
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/north-macedonia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            North Macedonia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/norway-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Norway
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/oman-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Oman
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="box-border caret-transparent hidden">
                      <ul className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(5,minmax(0px,1fr))] list-none gap-y-2.5 w-full pl-0">
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/pakistan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Pakistan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/panama-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Panama
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/papua-new-guinea-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Papua New Guinea
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/paraguay-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Paraguay
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/peru-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Peru
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/philippines-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Philippines
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/poland-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Poland
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/portugal-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Portugal
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/qatar-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Qatar
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/reunion-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Réunion
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/romania-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Romania
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/russia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Russia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/rwanda-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Rwanda
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/saint-barthelemy-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Saint Barthelemy
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/saint-kitts-and-nevis-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Saint Kitts and Nevis
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/saint-lucia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Saint Lucia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/saint-martin-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Saint Martin
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/saint-vincent-and-the-grenadines-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Saint Vincent and the Grenadines
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/saipan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Northern Mariana Islands (incl. Saipan)
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/saudi-arabia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Saudi Arabia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/serbia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Serbia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/seychelles-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Seychelles
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/sierra-leone-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Sierra Leone
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/singapore-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Singapore
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/slovakia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Slovakia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/slovenia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Slovenia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/south-africa-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            South Africa
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/south-korea-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            South Korea
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/spain-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Spain
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/sri-lanka-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Sri Lanka
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/sudan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Sudan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/sweden-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Sweden
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/switzerland-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Switzerland
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="box-border caret-transparent hidden">
                      <ul className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(5,minmax(0px,1fr))] list-none gap-y-2.5 w-full pl-0">
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/taiwan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Taiwan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/tajikistan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Tajikistan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/tanzania-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Tanzania
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/thailand-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Thailand
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/tonga-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Tonga
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/trinidad-and-tobago-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Trinidad and Tobago
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/tunisia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Tunisia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/turkey-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Turkey
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/turks-and-caicos-islands-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Turks and Caicos Islands
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/uganda-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Uganda
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/ukraine-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Ukraine
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/united-arab-emirates-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            United Arab Emirates
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/united-kingdom-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            United Kingdom
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/united-states-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            United States
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/uruguay-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Uruguay
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/uzbekistan-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Uzbekistan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/vanuatu-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Vanuatu
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/vietnam-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Vietnam
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/yemen-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Yemen
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/zambia-esim/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Zambia
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="box-border caret-transparent min-h-0 min-w-0 text-center md:min-h-[auto] md:min-w-[auto]">
                    <a
                      href="/all-esim/"
                      className="font-semibold items-center box-border caret-transparent gap-x-3.5 inline-flex border px-[109px] py-[11px] rounded-md border-solid border-white/50"
                    >
                      <span className="text-[15px] box-border caret-transparent block leading-[22px] min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                        Explore All Destinations
                      </span>
                      <img
                        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-10.svg"
                        alt="Icon"
                        className="box-border caret-transparent h-6 transform-none w-6 md:-scale-100"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute text-white/80 bg-sky-950 box-border caret-transparent hidden grid-rows-[0fr] w-full top-full md:grid">
        <div className="box-border caret-transparent min-h-0 min-w-0 overflow-hidden md:min-h-[auto] md:min-w-[auto]">
          <div className="box-border caret-transparent flex max-w-[1440px] w-full mx-auto">
            <ul className="box-border caret-transparent flex flex-col shrink-0 list-none max-w-[310px] min-h-0 min-w-0 w-full pl-0 border-r border-solid border-white md:min-h-[auto] md:min-w-[auto]">
              <li className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <button
                  type="button"
                  role="tab"
                  className="text-white items-center bg-sky-500/10 caret-transparent gap-x-3 flex justify-end gap-y-3 text-center w-full px-5 py-3"
                >
                  <span className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                    Travel Itinerary
                  </span>
                  <img
                    src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-8.svg"
                    alt="Icon"
                    className="box-border caret-transparent h-4 w-4"
                  />
                </button>
              </li>
            </ul>
            <div className="box-border caret-transparent basis-[0%] grow min-h-0 min-w-0 px-5 py-[11px] md:min-h-[auto] md:min-w-[auto]">
              <div className="box-border caret-transparent flex flex-col min-h-[360px] gap-y-5 w-full">
                <div className="items-center box-border caret-transparent gap-x-5 flex min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                  <span className="font-semibold box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                    All Destinations
                  </span>
                  <ul className="box-border caret-transparent gap-x-8 flex flex-wrap list-none min-h-0 min-w-0 gap-y-8 pl-0 md:min-h-[auto] md:min-w-[auto]">
                    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                      <button
                        type="button"
                        className="text-white text-[15px] bg-sky-500 caret-transparent leading-[22px] text-center text-nowrap border px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                      >
                        A - E
                      </button>
                    </li>
                    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                      <button
                        type="button"
                        className="text-[15px] bg-transparent caret-transparent leading-[22px] text-center text-nowrap border px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                      >
                        F - I
                      </button>
                    </li>
                    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                      <button
                        type="button"
                        className="text-[15px] bg-transparent caret-transparent leading-[22px] text-center text-nowrap border px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                      >
                        J - O
                      </button>
                    </li>
                    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                      <button
                        type="button"
                        className="text-[15px] bg-transparent caret-transparent leading-[22px] text-center text-nowrap border px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                      >
                        P - S
                      </button>
                    </li>
                    <li className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                      <button
                        type="button"
                        className="text-[15px] bg-transparent caret-transparent leading-[22px] text-center text-nowrap border px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                      >
                        T - Z
                      </button>
                    </li>
                  </ul>
                </div>
                <div className="box-border caret-transparent flex basis-[0%] flex-col grow justify-between min-h-0 min-w-0 gap-y-5 md:min-h-[auto] md:min-w-[auto]">
                  <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                    <div className="box-border caret-transparent">
                      <ul className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(5,minmax(0px,1fr))] list-none gap-y-2.5 w-full pl-0">
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/canada-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Canada
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/china-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            China
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block min-h-0 min-w-0 w-full md:min-h-[auto] md:min-w-[auto]">
                          <a
                            href="/europe-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Europe
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="box-border caret-transparent hidden">
                      <ul className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(5,minmax(0px,1fr))] list-none gap-y-2.5 w-full pl-0">
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/france-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            France
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/greece-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Greece
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/indonesia-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Indonesia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/italy-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Italy
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="box-border caret-transparent hidden">
                      <ul className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(5,minmax(0px,1fr))] list-none gap-y-2.5 w-full pl-0">
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/japan-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Japan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/latvia-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Latvia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/liechtenstein-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Liechtenstein
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/lithuania-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Lithuania
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/luxembourg-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Luxembourg
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/malaysia-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Malaysia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/malta-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Malta
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/netherlands-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Netherlands
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/norway-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Norway
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="box-border caret-transparent hidden">
                      <ul className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(5,minmax(0px,1fr))] list-none gap-y-2.5 w-full pl-0">
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/philippines-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Philippines
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/poland-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Poland
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/portugal-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Portugal
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/romania-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Romania
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/singapore-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Singapore
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/slovenia-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Slovenia
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/south-korea-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            South Korea
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/spain-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Spain
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/sweden-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Sweden
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="box-border caret-transparent hidden">
                      <ul className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(5,minmax(0px,1fr))] list-none gap-y-2.5 w-full pl-0">
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/taiwan-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Taiwan
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/turkey-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Türkiye
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/united-kingdom-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            United Kingdom
                          </a>
                        </li>
                        <li className="box-border break-inside-avoid caret-transparent block w-full">
                          <a
                            href="/vietnam-travel/"
                            className="text-[15px] box-border caret-transparent block leading-[22px] text-ellipsis text-nowrap w-full border overflow-hidden px-[11px] py-[3px] rounded-[23px] border-solid border-transparent"
                          >
                            Vietnam
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
