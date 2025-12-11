import React, { useCallback, useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../../Component/Index';
import { colors, } from '../../Constant/AllImports';
import { useFetchAllBrandProduct, useFetchWishlistProduct, } from '../../Services/Main/Hooks';
import ProductList from './Component/ProductList';
import { useFocusEffect } from '@react-navigation/native';
import { View } from 'react-native';
const WishListProduct = ({ route }: any) => {
    const { data, isLoading, hasNextPage, fetchNextPage, refetch }: any = useFetchWishlistProduct()
    useFocusEffect(
        useCallback(() => {
            refetch()
        }, [])
    );
    return (
        <View style={{ flex: 1, backgroundColor: colors.White }}>
            <Header title={"Wishlist"} isIcons={true} />
            <ProductList data={data?._payload || []} refetch={refetch} fetchNextPage={fetchNextPage} hasNextPage={hasNextPage} isLoading={isLoading} isPageRefresh={true} />
        </View>
    );
};

const styles = StyleSheet.create({
    listContainer: {
        padding: 12,
        paddingBottom: 20,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        marginBottom: 15,
        borderRadius: 5,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    content: {
        flex: 1,
        padding: 5,
        // justifyContent: 'space-between',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    title: {
        fontWeight: '700',
        fontSize: 14,
        color: '#333',
        width: '80%'
    },
    company: {
        fontSize: 12,
        color: '#888',
    },
    priceRow: {
        flexDirection: 'row',
    },

    mrp: {
        fontSize: 12,
        color: '#999',
        marginHorizontal: 6,
        textDecorationLine: 'line-through',
    },
    discount: {
        fontSize: 12,
        color: 'red',
    },
    addToCartButton: {
        backgroundColor: colors.DBlue,
        paddingVertical: 6,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 'auto'
    },
    addToCartText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    qtyControls: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.White,
        borderRadius: 8,
        overflow: 'hidden',
        width: '100%',
        justifyContent: 'space-around',
        marginTop: 'auto'
    },
    qtyButton: {
        paddingHorizontal: 0,
        paddingVertical: 0,
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: colors.DBlue,
        borderRadius: 5,
    },
    qtyBtnText: {
        paddingHorizontal: 20,
        paddingVertical: 2,
        fontSize: 18,
        color: '#333',
    },
    qtyBox: {
        backgroundColor: colors.White,
        paddingHorizontal: 25,
        paddingVertical: 4,
        borderWidth: 2,
        borderColor: colors.DBlue,
        borderRadius: 5,
    },
    qtyCount: {
        fontSize: 16,
        fontWeight: '600',
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        marginTop: 'auto'
    },
    price: {
        fontSize: 15,
        fontWeight: '700',
        color: '#4a6da7',
        marginRight: 5,
    },
    originalPrice: {
        fontSize: 12,
        color: '#888',
        textDecorationLine: 'line-through',
        marginRight: 5,
    },
    discountText: {
        color: 'green',
        textDecorationLine: 'none',
        fontWeight: '500',
        fontSize: 10,
    },
});

export default WishListProduct;

