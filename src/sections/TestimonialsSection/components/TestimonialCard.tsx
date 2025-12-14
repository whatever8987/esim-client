export type TestimonialCardProps = {
  variant: string;
  avatarUrl: string;
  name: string;
  username: string;
  timeAgo: string;
  iconUrl: string;
  testimonialText: string;
  footerType: "simple" | "social";
  simpleFooterTime?: string;
  simpleFooterLikes?: string;
  socialStats?: {
    icon1Url: string;
    icon1Count: string;
    icon2Url: string;
    icon2Count: string;
    icon3Url: string;
    icon3Count: string;
    icon4Url: string;
    icon4Count: string;
  };
};

export const TestimonialCard = (props: TestimonialCardProps) => {
  return (
    <div
      className={`relative box-border caret-transparent p-px rounded-lg shadow-md hover:shadow-lg transition-shadow ${props.variant}`}
    >
      <div className="bg-white box-border caret-transparent gap-x-3 flex p-3 rounded-lg">
        <picture className="box-border caret-transparent block">
          <img
            src={props.avatarUrl}
            alt={props.name}
            className="aspect-[auto_32_/_32] shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.25)_0px_0px_4px_1px] box-border caret-transparent max-w-full w-8 rounded-full"
          />
        </picture>
        <div className="box-border caret-transparent flex basis-[0%] flex-col grow gap-y-2">
          <div className="items-center box-border caret-transparent flex justify-between">
            <div className="items-center box-border caret-transparent gap-x-1 flex">
              <p className="text-[15px] font-semibold box-border caret-transparent leading-[22.5px]">
                {props.name}
              </p>
              <p className="text-[15px] box-border caret-transparent leading-[22.5px]">
                {props.username}
              </p>
            </div>
            <img
              src={props.iconUrl}
              alt="Icon"
              className="box-border caret-transparent h-4 w-4"
            />
          </div>
          <p className="text-[15px] box-border caret-transparent leading-[22.5px]">
            {props.testimonialText}
          </p>
          <div className="text-[13px] box-border caret-transparent gap-x-8 flex flex-wrap leading-[19.5px] gap-y-3">
            {props.footerType === "simple" ? (
              <>
                <span className="box-border caret-transparent block">
                  {props.simpleFooterTime}
                </span>
                <span className="box-border caret-transparent block">
                  {props.simpleFooterLikes}
                </span>
                <span className="box-border caret-transparent block">
                  Reply
                </span>
              </>
            ) : (
              <>
                <div className="items-center box-border caret-transparent gap-x-0.5 flex">
                  <img
                    src={props.socialStats?.icon1Url}
                    alt="Icon"
                    className="box-border caret-transparent h-4 w-4"
                  />
                  <span className="box-border caret-transparent block">
                    {props.socialStats?.icon1Count}
                  </span>
                </div>
                <div className="items-center box-border caret-transparent gap-x-0.5 flex">
                  <img
                    src={props.socialStats?.icon2Url}
                    alt="Icon"
                    className="box-border caret-transparent h-4 w-4"
                  />
                  <span className="box-border caret-transparent block">
                    {props.socialStats?.icon2Count}
                  </span>
                </div>
                <div className="items-center box-border caret-transparent gap-x-0.5 flex">
                  <img
                    src={props.socialStats?.icon3Url}
                    alt="Icon"
                    className="box-border caret-transparent h-4 w-4"
                  />
                  <span className="box-border caret-transparent block">
                    {props.socialStats?.icon3Count}
                  </span>
                </div>
                <div className="items-center box-border caret-transparent gap-x-0.5 flex">
                  <img
                    src={props.socialStats?.icon4Url}
                    alt="Icon"
                    className="box-border caret-transparent h-4 w-4"
                  />
                  <span className="box-border caret-transparent block">
                    {props.socialStats?.icon4Count}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
