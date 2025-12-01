"use client";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDate, setPerson, setSearchText } from "../../store/searchSlice";
import { RootState } from "../../store/store";
import Link from "next/link";

export default function NavBar() {
  const dispatch = useDispatch();
  const { date, persons, searchText } = useSelector(
    (state: RootState) => state.search
  );

  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <Link className="navbar-brand" href="/">
          Booking
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" href="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/properties">
                Properties
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/booking">
                Bookings
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/admin">
                Admin
              </Link>
            </li>
            <li className="nav-item dropdown">
              <input
                type="date"
                value={date}
                onChange={(e) => dispatch(setDate(e.target.value))}
                autoComplete="off"
              />

              <input
                type="number"
                placeholder="Persons"
                value={persons}
                onChange={(e) => dispatch(setPerson(e.target.value))}
                autoComplete="off"
              />
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              value={searchText}
              onChange={(e) => dispatch(setSearchText(e.target.value))}
              autoComplete="off"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}
