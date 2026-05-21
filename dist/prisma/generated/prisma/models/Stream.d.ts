import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type StreamModel = runtime.Types.Result.DefaultSelection<Prisma.$StreamPayload>;
export type AggregateStream = {
    _count: StreamCountAggregateOutputType | null;
    _min: StreamMinAggregateOutputType | null;
    _max: StreamMaxAggregateOutputType | null;
};
export type StreamMinAggregateOutputType = {
    id: string | null;
    streamKey: string | null;
    streamUrl: string | null;
    streamerId: string | null;
    streamAt: Date | null;
    endedAt: Date | null;
};
export type StreamMaxAggregateOutputType = {
    id: string | null;
    streamKey: string | null;
    streamUrl: string | null;
    streamerId: string | null;
    streamAt: Date | null;
    endedAt: Date | null;
};
export type StreamCountAggregateOutputType = {
    id: number;
    streamKey: number;
    streamUrl: number;
    streamerId: number;
    streamAt: number;
    endedAt: number;
    _all: number;
};
export type StreamMinAggregateInputType = {
    id?: true;
    streamKey?: true;
    streamUrl?: true;
    streamerId?: true;
    streamAt?: true;
    endedAt?: true;
};
export type StreamMaxAggregateInputType = {
    id?: true;
    streamKey?: true;
    streamUrl?: true;
    streamerId?: true;
    streamAt?: true;
    endedAt?: true;
};
export type StreamCountAggregateInputType = {
    id?: true;
    streamKey?: true;
    streamUrl?: true;
    streamerId?: true;
    streamAt?: true;
    endedAt?: true;
    _all?: true;
};
export type StreamAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StreamWhereInput;
    orderBy?: Prisma.StreamOrderByWithRelationInput | Prisma.StreamOrderByWithRelationInput[];
    cursor?: Prisma.StreamWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | StreamCountAggregateInputType;
    _min?: StreamMinAggregateInputType;
    _max?: StreamMaxAggregateInputType;
};
export type GetStreamAggregateType<T extends StreamAggregateArgs> = {
    [P in keyof T & keyof AggregateStream]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStream[P]> : Prisma.GetScalarType<T[P], AggregateStream[P]>;
};
export type StreamGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StreamWhereInput;
    orderBy?: Prisma.StreamOrderByWithAggregationInput | Prisma.StreamOrderByWithAggregationInput[];
    by: Prisma.StreamScalarFieldEnum[] | Prisma.StreamScalarFieldEnum;
    having?: Prisma.StreamScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StreamCountAggregateInputType | true;
    _min?: StreamMinAggregateInputType;
    _max?: StreamMaxAggregateInputType;
};
export type StreamGroupByOutputType = {
    id: string;
    streamKey: string;
    streamUrl: string | null;
    streamerId: string;
    streamAt: Date;
    endedAt: Date;
    _count: StreamCountAggregateOutputType | null;
    _min: StreamMinAggregateOutputType | null;
    _max: StreamMaxAggregateOutputType | null;
};
export type GetStreamGroupByPayload<T extends StreamGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StreamGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StreamGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StreamGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StreamGroupByOutputType[P]>;
}>>;
export type StreamWhereInput = {
    AND?: Prisma.StreamWhereInput | Prisma.StreamWhereInput[];
    OR?: Prisma.StreamWhereInput[];
    NOT?: Prisma.StreamWhereInput | Prisma.StreamWhereInput[];
    id?: Prisma.StringFilter<"Stream"> | string;
    streamKey?: Prisma.StringFilter<"Stream"> | string;
    streamUrl?: Prisma.StringNullableFilter<"Stream"> | string | null;
    streamerId?: Prisma.StringFilter<"Stream"> | string;
    streamAt?: Prisma.DateTimeFilter<"Stream"> | Date | string;
    endedAt?: Prisma.DateTimeFilter<"Stream"> | Date | string;
    streamer?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type StreamOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    streamKey?: Prisma.SortOrder;
    streamUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    streamerId?: Prisma.SortOrder;
    streamAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    streamer?: Prisma.UserOrderByWithRelationInput;
};
export type StreamWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.StreamWhereInput | Prisma.StreamWhereInput[];
    OR?: Prisma.StreamWhereInput[];
    NOT?: Prisma.StreamWhereInput | Prisma.StreamWhereInput[];
    streamKey?: Prisma.StringFilter<"Stream"> | string;
    streamUrl?: Prisma.StringNullableFilter<"Stream"> | string | null;
    streamerId?: Prisma.StringFilter<"Stream"> | string;
    streamAt?: Prisma.DateTimeFilter<"Stream"> | Date | string;
    endedAt?: Prisma.DateTimeFilter<"Stream"> | Date | string;
    streamer?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id">;
export type StreamOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    streamKey?: Prisma.SortOrder;
    streamUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    streamerId?: Prisma.SortOrder;
    streamAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    _count?: Prisma.StreamCountOrderByAggregateInput;
    _max?: Prisma.StreamMaxOrderByAggregateInput;
    _min?: Prisma.StreamMinOrderByAggregateInput;
};
export type StreamScalarWhereWithAggregatesInput = {
    AND?: Prisma.StreamScalarWhereWithAggregatesInput | Prisma.StreamScalarWhereWithAggregatesInput[];
    OR?: Prisma.StreamScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StreamScalarWhereWithAggregatesInput | Prisma.StreamScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Stream"> | string;
    streamKey?: Prisma.StringWithAggregatesFilter<"Stream"> | string;
    streamUrl?: Prisma.StringNullableWithAggregatesFilter<"Stream"> | string | null;
    streamerId?: Prisma.StringWithAggregatesFilter<"Stream"> | string;
    streamAt?: Prisma.DateTimeWithAggregatesFilter<"Stream"> | Date | string;
    endedAt?: Prisma.DateTimeWithAggregatesFilter<"Stream"> | Date | string;
};
export type StreamCreateInput = {
    id?: string;
    streamKey: string;
    streamUrl?: string | null;
    streamAt?: Date | string;
    endedAt?: Date | string;
    streamer: Prisma.UserCreateNestedOneWithoutStreamsInput;
};
export type StreamUncheckedCreateInput = {
    id?: string;
    streamKey: string;
    streamUrl?: string | null;
    streamerId: string;
    streamAt?: Date | string;
    endedAt?: Date | string;
};
export type StreamUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    streamKey?: Prisma.StringFieldUpdateOperationsInput | string;
    streamUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    streamAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    streamer?: Prisma.UserUpdateOneRequiredWithoutStreamsNestedInput;
};
export type StreamUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    streamKey?: Prisma.StringFieldUpdateOperationsInput | string;
    streamUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    streamerId?: Prisma.StringFieldUpdateOperationsInput | string;
    streamAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StreamCreateManyInput = {
    id?: string;
    streamKey: string;
    streamUrl?: string | null;
    streamerId: string;
    streamAt?: Date | string;
    endedAt?: Date | string;
};
export type StreamUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    streamKey?: Prisma.StringFieldUpdateOperationsInput | string;
    streamUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    streamAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StreamUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    streamKey?: Prisma.StringFieldUpdateOperationsInput | string;
    streamUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    streamerId?: Prisma.StringFieldUpdateOperationsInput | string;
    streamAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StreamListRelationFilter = {
    every?: Prisma.StreamWhereInput;
    some?: Prisma.StreamWhereInput;
    none?: Prisma.StreamWhereInput;
};
export type StreamOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StreamCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    streamKey?: Prisma.SortOrder;
    streamUrl?: Prisma.SortOrder;
    streamerId?: Prisma.SortOrder;
    streamAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
};
export type StreamMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    streamKey?: Prisma.SortOrder;
    streamUrl?: Prisma.SortOrder;
    streamerId?: Prisma.SortOrder;
    streamAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
};
export type StreamMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    streamKey?: Prisma.SortOrder;
    streamUrl?: Prisma.SortOrder;
    streamerId?: Prisma.SortOrder;
    streamAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
};
export type StreamCreateNestedManyWithoutStreamerInput = {
    create?: Prisma.XOR<Prisma.StreamCreateWithoutStreamerInput, Prisma.StreamUncheckedCreateWithoutStreamerInput> | Prisma.StreamCreateWithoutStreamerInput[] | Prisma.StreamUncheckedCreateWithoutStreamerInput[];
    connectOrCreate?: Prisma.StreamCreateOrConnectWithoutStreamerInput | Prisma.StreamCreateOrConnectWithoutStreamerInput[];
    createMany?: Prisma.StreamCreateManyStreamerInputEnvelope;
    connect?: Prisma.StreamWhereUniqueInput | Prisma.StreamWhereUniqueInput[];
};
export type StreamUncheckedCreateNestedManyWithoutStreamerInput = {
    create?: Prisma.XOR<Prisma.StreamCreateWithoutStreamerInput, Prisma.StreamUncheckedCreateWithoutStreamerInput> | Prisma.StreamCreateWithoutStreamerInput[] | Prisma.StreamUncheckedCreateWithoutStreamerInput[];
    connectOrCreate?: Prisma.StreamCreateOrConnectWithoutStreamerInput | Prisma.StreamCreateOrConnectWithoutStreamerInput[];
    createMany?: Prisma.StreamCreateManyStreamerInputEnvelope;
    connect?: Prisma.StreamWhereUniqueInput | Prisma.StreamWhereUniqueInput[];
};
export type StreamUpdateManyWithoutStreamerNestedInput = {
    create?: Prisma.XOR<Prisma.StreamCreateWithoutStreamerInput, Prisma.StreamUncheckedCreateWithoutStreamerInput> | Prisma.StreamCreateWithoutStreamerInput[] | Prisma.StreamUncheckedCreateWithoutStreamerInput[];
    connectOrCreate?: Prisma.StreamCreateOrConnectWithoutStreamerInput | Prisma.StreamCreateOrConnectWithoutStreamerInput[];
    upsert?: Prisma.StreamUpsertWithWhereUniqueWithoutStreamerInput | Prisma.StreamUpsertWithWhereUniqueWithoutStreamerInput[];
    createMany?: Prisma.StreamCreateManyStreamerInputEnvelope;
    set?: Prisma.StreamWhereUniqueInput | Prisma.StreamWhereUniqueInput[];
    disconnect?: Prisma.StreamWhereUniqueInput | Prisma.StreamWhereUniqueInput[];
    delete?: Prisma.StreamWhereUniqueInput | Prisma.StreamWhereUniqueInput[];
    connect?: Prisma.StreamWhereUniqueInput | Prisma.StreamWhereUniqueInput[];
    update?: Prisma.StreamUpdateWithWhereUniqueWithoutStreamerInput | Prisma.StreamUpdateWithWhereUniqueWithoutStreamerInput[];
    updateMany?: Prisma.StreamUpdateManyWithWhereWithoutStreamerInput | Prisma.StreamUpdateManyWithWhereWithoutStreamerInput[];
    deleteMany?: Prisma.StreamScalarWhereInput | Prisma.StreamScalarWhereInput[];
};
export type StreamUncheckedUpdateManyWithoutStreamerNestedInput = {
    create?: Prisma.XOR<Prisma.StreamCreateWithoutStreamerInput, Prisma.StreamUncheckedCreateWithoutStreamerInput> | Prisma.StreamCreateWithoutStreamerInput[] | Prisma.StreamUncheckedCreateWithoutStreamerInput[];
    connectOrCreate?: Prisma.StreamCreateOrConnectWithoutStreamerInput | Prisma.StreamCreateOrConnectWithoutStreamerInput[];
    upsert?: Prisma.StreamUpsertWithWhereUniqueWithoutStreamerInput | Prisma.StreamUpsertWithWhereUniqueWithoutStreamerInput[];
    createMany?: Prisma.StreamCreateManyStreamerInputEnvelope;
    set?: Prisma.StreamWhereUniqueInput | Prisma.StreamWhereUniqueInput[];
    disconnect?: Prisma.StreamWhereUniqueInput | Prisma.StreamWhereUniqueInput[];
    delete?: Prisma.StreamWhereUniqueInput | Prisma.StreamWhereUniqueInput[];
    connect?: Prisma.StreamWhereUniqueInput | Prisma.StreamWhereUniqueInput[];
    update?: Prisma.StreamUpdateWithWhereUniqueWithoutStreamerInput | Prisma.StreamUpdateWithWhereUniqueWithoutStreamerInput[];
    updateMany?: Prisma.StreamUpdateManyWithWhereWithoutStreamerInput | Prisma.StreamUpdateManyWithWhereWithoutStreamerInput[];
    deleteMany?: Prisma.StreamScalarWhereInput | Prisma.StreamScalarWhereInput[];
};
export type StreamCreateWithoutStreamerInput = {
    id?: string;
    streamKey: string;
    streamUrl?: string | null;
    streamAt?: Date | string;
    endedAt?: Date | string;
};
export type StreamUncheckedCreateWithoutStreamerInput = {
    id?: string;
    streamKey: string;
    streamUrl?: string | null;
    streamAt?: Date | string;
    endedAt?: Date | string;
};
export type StreamCreateOrConnectWithoutStreamerInput = {
    where: Prisma.StreamWhereUniqueInput;
    create: Prisma.XOR<Prisma.StreamCreateWithoutStreamerInput, Prisma.StreamUncheckedCreateWithoutStreamerInput>;
};
export type StreamCreateManyStreamerInputEnvelope = {
    data: Prisma.StreamCreateManyStreamerInput | Prisma.StreamCreateManyStreamerInput[];
    skipDuplicates?: boolean;
};
export type StreamUpsertWithWhereUniqueWithoutStreamerInput = {
    where: Prisma.StreamWhereUniqueInput;
    update: Prisma.XOR<Prisma.StreamUpdateWithoutStreamerInput, Prisma.StreamUncheckedUpdateWithoutStreamerInput>;
    create: Prisma.XOR<Prisma.StreamCreateWithoutStreamerInput, Prisma.StreamUncheckedCreateWithoutStreamerInput>;
};
export type StreamUpdateWithWhereUniqueWithoutStreamerInput = {
    where: Prisma.StreamWhereUniqueInput;
    data: Prisma.XOR<Prisma.StreamUpdateWithoutStreamerInput, Prisma.StreamUncheckedUpdateWithoutStreamerInput>;
};
export type StreamUpdateManyWithWhereWithoutStreamerInput = {
    where: Prisma.StreamScalarWhereInput;
    data: Prisma.XOR<Prisma.StreamUpdateManyMutationInput, Prisma.StreamUncheckedUpdateManyWithoutStreamerInput>;
};
export type StreamScalarWhereInput = {
    AND?: Prisma.StreamScalarWhereInput | Prisma.StreamScalarWhereInput[];
    OR?: Prisma.StreamScalarWhereInput[];
    NOT?: Prisma.StreamScalarWhereInput | Prisma.StreamScalarWhereInput[];
    id?: Prisma.StringFilter<"Stream"> | string;
    streamKey?: Prisma.StringFilter<"Stream"> | string;
    streamUrl?: Prisma.StringNullableFilter<"Stream"> | string | null;
    streamerId?: Prisma.StringFilter<"Stream"> | string;
    streamAt?: Prisma.DateTimeFilter<"Stream"> | Date | string;
    endedAt?: Prisma.DateTimeFilter<"Stream"> | Date | string;
};
export type StreamCreateManyStreamerInput = {
    id?: string;
    streamKey: string;
    streamUrl?: string | null;
    streamAt?: Date | string;
    endedAt?: Date | string;
};
export type StreamUpdateWithoutStreamerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    streamKey?: Prisma.StringFieldUpdateOperationsInput | string;
    streamUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    streamAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StreamUncheckedUpdateWithoutStreamerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    streamKey?: Prisma.StringFieldUpdateOperationsInput | string;
    streamUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    streamAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StreamUncheckedUpdateManyWithoutStreamerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    streamKey?: Prisma.StringFieldUpdateOperationsInput | string;
    streamUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    streamAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StreamSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    streamKey?: boolean;
    streamUrl?: boolean;
    streamerId?: boolean;
    streamAt?: boolean;
    endedAt?: boolean;
    streamer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["stream"]>;
export type StreamSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    streamKey?: boolean;
    streamUrl?: boolean;
    streamerId?: boolean;
    streamAt?: boolean;
    endedAt?: boolean;
    streamer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["stream"]>;
export type StreamSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    streamKey?: boolean;
    streamUrl?: boolean;
    streamerId?: boolean;
    streamAt?: boolean;
    endedAt?: boolean;
    streamer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["stream"]>;
export type StreamSelectScalar = {
    id?: boolean;
    streamKey?: boolean;
    streamUrl?: boolean;
    streamerId?: boolean;
    streamAt?: boolean;
    endedAt?: boolean;
};
export type StreamOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "streamKey" | "streamUrl" | "streamerId" | "streamAt" | "endedAt", ExtArgs["result"]["stream"]>;
export type StreamInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    streamer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type StreamIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    streamer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type StreamIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    streamer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $StreamPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Stream";
    objects: {
        streamer: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        streamKey: string;
        streamUrl: string | null;
        streamerId: string;
        streamAt: Date;
        endedAt: Date;
    }, ExtArgs["result"]["stream"]>;
    composites: {};
};
export type StreamGetPayload<S extends boolean | null | undefined | StreamDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StreamPayload, S>;
export type StreamCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StreamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StreamCountAggregateInputType | true;
};
export interface StreamDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Stream'];
        meta: {
            name: 'Stream';
        };
    };
    findUnique<T extends StreamFindUniqueArgs>(args: Prisma.SelectSubset<T, StreamFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StreamClient<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends StreamFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StreamFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StreamClient<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends StreamFindFirstArgs>(args?: Prisma.SelectSubset<T, StreamFindFirstArgs<ExtArgs>>): Prisma.Prisma__StreamClient<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends StreamFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StreamFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StreamClient<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends StreamFindManyArgs>(args?: Prisma.SelectSubset<T, StreamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends StreamCreateArgs>(args: Prisma.SelectSubset<T, StreamCreateArgs<ExtArgs>>): Prisma.Prisma__StreamClient<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends StreamCreateManyArgs>(args?: Prisma.SelectSubset<T, StreamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends StreamCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, StreamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends StreamDeleteArgs>(args: Prisma.SelectSubset<T, StreamDeleteArgs<ExtArgs>>): Prisma.Prisma__StreamClient<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends StreamUpdateArgs>(args: Prisma.SelectSubset<T, StreamUpdateArgs<ExtArgs>>): Prisma.Prisma__StreamClient<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends StreamDeleteManyArgs>(args?: Prisma.SelectSubset<T, StreamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends StreamUpdateManyArgs>(args: Prisma.SelectSubset<T, StreamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends StreamUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, StreamUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends StreamUpsertArgs>(args: Prisma.SelectSubset<T, StreamUpsertArgs<ExtArgs>>): Prisma.Prisma__StreamClient<runtime.Types.Result.GetResult<Prisma.$StreamPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends StreamCountArgs>(args?: Prisma.Subset<T, StreamCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StreamCountAggregateOutputType> : number>;
    aggregate<T extends StreamAggregateArgs>(args: Prisma.Subset<T, StreamAggregateArgs>): Prisma.PrismaPromise<GetStreamAggregateType<T>>;
    groupBy<T extends StreamGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StreamGroupByArgs['orderBy'];
    } : {
        orderBy?: StreamGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StreamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStreamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: StreamFieldRefs;
}
export interface Prisma__StreamClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    streamer<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface StreamFieldRefs {
    readonly id: Prisma.FieldRef<"Stream", 'String'>;
    readonly streamKey: Prisma.FieldRef<"Stream", 'String'>;
    readonly streamUrl: Prisma.FieldRef<"Stream", 'String'>;
    readonly streamerId: Prisma.FieldRef<"Stream", 'String'>;
    readonly streamAt: Prisma.FieldRef<"Stream", 'DateTime'>;
    readonly endedAt: Prisma.FieldRef<"Stream", 'DateTime'>;
}
export type StreamFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelect<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    include?: Prisma.StreamInclude<ExtArgs> | null;
    where: Prisma.StreamWhereUniqueInput;
};
export type StreamFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelect<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    include?: Prisma.StreamInclude<ExtArgs> | null;
    where: Prisma.StreamWhereUniqueInput;
};
export type StreamFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelect<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    include?: Prisma.StreamInclude<ExtArgs> | null;
    where?: Prisma.StreamWhereInput;
    orderBy?: Prisma.StreamOrderByWithRelationInput | Prisma.StreamOrderByWithRelationInput[];
    cursor?: Prisma.StreamWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StreamScalarFieldEnum | Prisma.StreamScalarFieldEnum[];
};
export type StreamFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelect<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    include?: Prisma.StreamInclude<ExtArgs> | null;
    where?: Prisma.StreamWhereInput;
    orderBy?: Prisma.StreamOrderByWithRelationInput | Prisma.StreamOrderByWithRelationInput[];
    cursor?: Prisma.StreamWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StreamScalarFieldEnum | Prisma.StreamScalarFieldEnum[];
};
export type StreamFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelect<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    include?: Prisma.StreamInclude<ExtArgs> | null;
    where?: Prisma.StreamWhereInput;
    orderBy?: Prisma.StreamOrderByWithRelationInput | Prisma.StreamOrderByWithRelationInput[];
    cursor?: Prisma.StreamWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StreamScalarFieldEnum | Prisma.StreamScalarFieldEnum[];
};
export type StreamCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelect<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    include?: Prisma.StreamInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StreamCreateInput, Prisma.StreamUncheckedCreateInput>;
};
export type StreamCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.StreamCreateManyInput | Prisma.StreamCreateManyInput[];
    skipDuplicates?: boolean;
};
export type StreamCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    data: Prisma.StreamCreateManyInput | Prisma.StreamCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.StreamIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type StreamUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelect<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    include?: Prisma.StreamInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StreamUpdateInput, Prisma.StreamUncheckedUpdateInput>;
    where: Prisma.StreamWhereUniqueInput;
};
export type StreamUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.StreamUpdateManyMutationInput, Prisma.StreamUncheckedUpdateManyInput>;
    where?: Prisma.StreamWhereInput;
    limit?: number;
};
export type StreamUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StreamUpdateManyMutationInput, Prisma.StreamUncheckedUpdateManyInput>;
    where?: Prisma.StreamWhereInput;
    limit?: number;
    include?: Prisma.StreamIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type StreamUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelect<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    include?: Prisma.StreamInclude<ExtArgs> | null;
    where: Prisma.StreamWhereUniqueInput;
    create: Prisma.XOR<Prisma.StreamCreateInput, Prisma.StreamUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.StreamUpdateInput, Prisma.StreamUncheckedUpdateInput>;
};
export type StreamDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelect<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    include?: Prisma.StreamInclude<ExtArgs> | null;
    where: Prisma.StreamWhereUniqueInput;
};
export type StreamDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StreamWhereInput;
    limit?: number;
};
export type StreamDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StreamSelect<ExtArgs> | null;
    omit?: Prisma.StreamOmit<ExtArgs> | null;
    include?: Prisma.StreamInclude<ExtArgs> | null;
};
